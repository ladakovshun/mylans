'use client';

import { useState } from 'react';
import type { Comment, User } from '@/lib/types';
import { useAuth } from '@/contexts/auth-provider';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { MoreVertical, Star, Trash, Shield, Flag, Edit, Save, X } from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
} from '@/components/ui/dropdown-menu';
import { Badge } from '@/components/ui/badge';
import { useToast } from '@/hooks/use-toast';
import { Slider } from '@/components/ui/slider';

interface CommentsSectionProps {
  articleId: number;
  initialComments: Comment[];
  allUsers: User[];
}

function CommentItem({
  comment,
  user,
  onDelete,
  onUpdate,
}: {
  comment: Comment;
  user: User | undefined;
  onDelete: (id: number) => void;
  onUpdate: (id: number, data: Partial<Pick<Comment, 'status' | 'text' | 'rating'>>) => void;
}) {
  const { user: currentUser } = useAuth();
  const { toast } = useToast();
  const [isEditing, setIsEditing] = useState(false);
  const [editedText, setEditedText] = useState(comment.text);
  const [editedRating, setEditedRating] = useState(comment.rating);

  const canModify = currentUser.role === 'admin' || currentUser.role === 'moderator';
  const isOwner = currentUser.id === comment.userId;
  const canEdit = isOwner || canModify;

  const handleSave = () => {
    onUpdate(comment.id, { text: editedText, rating: editedRating });
    setIsEditing(false);
    toast({ title: 'Comment Updated' });
  };
  
  const handleCancel = () => {
    setEditedText(comment.text);
    setEditedRating(comment.rating);
    setIsEditing(false);
  };

  return (
    <div className="flex space-x-4">
      <Avatar>
        <AvatarImage src={user?.avatarUrl} alt={user?.nickname} />
        <AvatarFallback>{user?.nickname?.charAt(0) || '?'}</AvatarFallback>
      </Avatar>
      <div className="flex-1">
        <div className="flex justify-between items-start">
          <div>
            <p className="font-semibold">{user?.nickname}</p>
            <p className="text-xs text-muted-foreground">
              {new Date(comment.date).toLocaleString()}
            </p>
          </div>
          <div className="flex items-center gap-2">
            {comment.status === 'spam' && <Badge variant="destructive">Spam</Badge>}
            {comment.status === 'draft' && <Badge variant="outline">Draft</Badge>}
            {canEdit && (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="icon" className="h-8 w-8">
                    <MoreVertical className="h-4 w-4" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                   <DropdownMenuItem onSelect={() => setIsEditing(true)}>
                      <Edit className="mr-2 h-4 w-4" />
                      Edit
                    </DropdownMenuItem>
                  {isOwner && (
                     <DropdownMenuItem onSelect={() => onUpdate(comment.id, { status: comment.status === 'draft' ? 'published' : 'draft' })}>
                      {comment.status === 'draft' ? 'Publish' : 'Set as Draft'}
                    </DropdownMenuItem>
                  )}
                  {canModify && (
                    <>
                      <DropdownMenuItem onSelect={() => onUpdate(comment.id, { status: 'published' })}>
                        <Shield className="mr-2 h-4 w-4" />
                        Approve
                      </DropdownMenuItem>
                       <DropdownMenuItem onSelect={() => onUpdate(comment.id, { status: 'spam' })}>
                        <Flag className="mr-2 h-4 w-4" />
                        Mark as Spam
                      </DropdownMenuItem>
                    </>
                  )}
                   {(canModify || isOwner) && (
                    <>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem className="text-red-600" onSelect={() => onDelete(comment.id)}>
                        <Trash className="mr-2 h-4 w-4" />
                        Delete
                      </DropdownMenuItem>
                    </>
                  )}
                </DropdownMenuContent>
              </DropdownMenu>
            )}
          </div>
        </div>
        
        {isEditing ? (
          <div className="mt-2 space-y-4">
            <Textarea 
              value={editedText}
              onChange={(e) => setEditedText(e.target.value)}
              rows={3}
            />
            <div className="space-y-2">
              <label className="text-sm font-medium">Rating: {editedRating}</label>
              <Slider
                  value={[editedRating]}
                  onValueChange={(value) => setEditedRating(value[0])}
                  max={5}
                  min={1}
                  step={1}
              />
            </div>
            <div className="flex justify-end gap-2">
              <Button variant="ghost" size="icon" onClick={handleCancel}><X className="h-4 w-4" /></Button>
              <Button size="icon" onClick={handleSave}><Save className="h-4 w-4" /></Button>
            </div>
          </div>
        ) : (
          <>
            <p className="mt-2 text-foreground/90">{comment.text}</p>
            <div className="flex items-center mt-2">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star
                  key={i}
                  className={`h-4 w-4 ${
                    i < comment.rating ? 'text-yellow-500 fill-yellow-500' : 'text-gray-300'
                  }`}
                />
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default function CommentsSection({ articleId, initialComments, allUsers }: CommentsSectionProps) {
  const [comments, setComments] = useState<Comment[]>(initialComments);
  const [newComment, setNewComment] = useState('');
  const { user } = useAuth();
  const { toast } = useToast();

  const handleAddComment = () => {
    if (newComment.trim() === '') return;

    if (user.role === 'guest') {
      toast({
        title: 'Login Required',
        description: 'You must be logged in to post a comment.',
        variant: 'destructive',
      });
      return;
    }

    const comment: Comment = {
      id: Math.max(0, ...comments.map(c => c.id)) + 1,
      articleId,
      userId: user.id,
      text: newComment,
      date: new Date().toISOString(),
      rating: 4, // default rating
      status: 'published',
    };
    setComments([comment, ...comments]);
    setNewComment('');
    toast({
        title: 'Comment Posted!',
        description: 'Your comment has been added.',
    });
  };

  const handleDelete = (id: number) => {
    setComments(comments.filter(c => c.id !== id));
    toast({ title: 'Comment Deleted' });
  };

  const handleUpdate = (id: number, data: Partial<Pick<Comment, 'status' | 'text' | 'rating'>>) => {
    setComments(comments.map(c => c.id === id ? {...c, ...data} : c));
    toast({ title: 'Comment Updated' });
  };

  const visibleComments = comments.filter(comment => {
    const canView = comment.status === 'published' || user.id === comment.userId || user.role === 'admin' || user.role === 'moderator';
    return canView;
  });

  return (
    <Card>
      <CardHeader>
        <h2 className="font-headline text-2xl font-semibold">Comments ({visibleComments.length})</h2>
      </CardHeader>
      <CardContent className="space-y-6">
        {user.role !== 'guest' && (
          <div className="space-y-2">
            <Textarea
              placeholder="Write a comment..."
              value={newComment}
              onChange={(e) => setNewComment(e.target.value)}
              rows={3}
            />
            <div className="flex justify-end">
              <Button onClick={handleAddComment}>Post Comment</Button>
            </div>
          </div>
        )}
        {visibleComments.length > 0 ? (
          <div className="space-y-6">
            {visibleComments.map((comment) => (
              <CommentItem
                key={comment.id}
                comment={comment}
                user={allUsers.find((u) => u.id === comment.userId)}
                onDelete={handleDelete}
                onUpdate={handleUpdate}
              />
            ))}
          </div>
        ) : (
          <p className="text-muted-foreground text-center py-4">Be the first to comment.</p>
        )}
      </CardContent>
    </Card>
  );
}
