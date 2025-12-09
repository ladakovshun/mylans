'use client';

import { useState } from 'react';
import { Bar, BarChart, CartesianGrid, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import type { Article } from '@/lib/types';
import { useAuth } from '@/contexts/auth-provider';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';

interface ArticleViewsChartProps {
  initialArticles: Article[];
}

export default function ArticleViewsChart({ initialArticles }: ArticleViewsChartProps) {
  const [articles, setArticles] = useState<Article[]>(initialArticles);
  const [selectedArticleId, setSelectedArticleId] = useState<string>(initialArticles[0]?.id.toString() || '');
  const [newViews, setNewViews] = useState<string>('');
  const { user } = useAuth();
  const { toast } = useToast();

  const canModify = user.role === 'admin' || user.role === 'moderator';

  const chartData = articles.map(article => ({
    name: article.title.split(' ').slice(0, 3).join(' ') + '...',
    views: article.views,
  }));
  
  const handleUpdateViews = () => {
    const views = parseInt(newViews, 10);
    if (isNaN(views) || !selectedArticleId) {
      toast({ title: 'Invalid input', description: 'Please select an article and enter a valid number.', variant: 'destructive'});
      return;
    }

    setArticles(prevArticles => 
      prevArticles.map(article => 
        article.id === parseInt(selectedArticleId) ? { ...article, views } : article
      )
    );
    toast({ title: 'Views Updated', description: `Views for the selected article have been set to ${views}.`});
    setNewViews('');
  };

  return (
    <div className="grid gap-8 lg:grid-cols-3">
      <div className="lg:col-span-2">
        <div className="h-[400px] w-full">
            <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="name" fontSize={12} tickLine={false} axisLine={false} angle={-30} textAnchor="end" height={80} />
                <YAxis fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'hsl(var(--background))',
                    borderColor: 'hsl(var(--border))',
                  }}
                />
                <Bar dataKey="views" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
            </BarChart>
            </ResponsiveContainer>
        </div>
      </div>
      <div>
        <Card>
          <CardHeader>
            <CardTitle className="text-lg font-semibold">Update Views</CardTitle>
            <CardDescription>
              {canModify ? 'Select an article to modify its view count.' : 'You do not have permission to modify views.'}
            </CardDescription>
          </CardHeader>
          {canModify && (
            <CardContent className="space-y-4">
              <Select onValueChange={setSelectedArticleId} defaultValue={selectedArticleId}>
                <SelectTrigger>
                  <SelectValue placeholder="Select an article" />
                </SelectTrigger>
                <SelectContent>
                  {articles.map(article => (
                    <SelectItem key={article.id} value={article.id.toString()}>
                      {article.title}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <Input 
                type="number" 
                placeholder="New view count" 
                value={newViews}
                onChange={(e) => setNewViews(e.target.value)}
              />
              <Button onClick={handleUpdateViews} className="w-full">Update</Button>
            </CardContent>
          )}
        </Card>
      </div>
    </div>
  );
}
