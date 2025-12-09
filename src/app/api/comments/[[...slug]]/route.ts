import { NextResponse } from 'next/server';
import { comments, users } from '@/lib/data';
import type { Comment } from '@/lib/types';

// GET /api/comments or /api/comments/[id]
export async function GET(request: Request, { params }: { params: { slug?: string[] } }) {
  const id = params.slug?.[0];

  if (id) {
    const comment = comments.find(c => c.id.toString() === id);
    if (comment) {
      const user = users.find(u => u.id === comment.userId);
      return NextResponse.json({ ...comment, user });
    }
    return NextResponse.json({ error: 'Comment not found' }, { status: 404 });
  }

  // Add user data to each comment
  const commentsWithUsers = comments.map(comment => ({
      ...comment,
      user: users.find(u => u.id === comment.userId)
  }));
  return NextResponse.json(commentsWithUsers);
}

// POST /api/comments
export async function POST(request: Request) {
  try {
    const body = await request.json();
    const newComment: Comment = {
      id: Math.max(0, ...comments.map(c => c.id)) + 1,
      text: body.text || 'Default comment text',
      articleId: body.articleId || 1,
      userId: 3, // Mock user
      date: new Date().toISOString(),
      rating: 4,
      status: 'published',
    };
    // In a real app, you would save this to a database.
    // Here we just return it.
    return NextResponse.json(newComment, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: 'Invalid request body' }, { status: 400 });
  }
}

// PUT /api/comments/[id]
export async function PUT(request: Request, { params }: { params: { slug?: string[] } }) {
  const id = params.slug?.[0];
  if (!id) {
    return NextResponse.json({ error: 'Comment ID is required' }, { status: 400 });
  }
  
  const comment = comments.find(c => c.id.toString() === id);
  if (!comment) {
    return NextResponse.json({ error: 'Comment not found' }, { status: 404 });
  }

  try {
    const body = await request.json();
    const updatedComment = { ...comment, ...body };
    // In a real app, you would update the database.
    return NextResponse.json(updatedComment);
  } catch (error) {
    return NextResponse.json({ error: 'Invalid request body' }, { status: 400 });
  }
}

// DELETE /api/comments/[id]
export async function DELETE(request: Request, { params }: { params: { slug?: string[] } }) {
    const id = params.slug?.[0];
    if (!id) {
      return NextResponse.json({ error: 'Comment ID is required' }, { status: 400 });
    }

    const commentIndex = comments.findIndex(c => c.id.toString() === id);
    if (commentIndex === -1) {
        return NextResponse.json({ error: 'Comment not found' }, { status: 404 });
    }
    
    // In a real app, you would delete from the database.
    return NextResponse.json({ message: `Comment with ID ${id} deleted successfully.` });
}
