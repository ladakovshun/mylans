'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ScrollArea } from '@/components/ui/scroll-area';

export default function HttpClientPage() {
  const [response, setResponse] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [resourceId, setResourceId] = useState('1');

  const executeRequest = async (method: string, path: string, body?: any) => {
    setLoading(true);
    setResponse(null);
    try {
      const res = await fetch(`/api/${path}`, {
        method,
        headers: {
          'Content-Type': 'application/json',
        },
        body: body ? JSON.stringify(body) : undefined,
      });
      const data = await res.json();
      setResponse({ status: res.status, data });
    } catch (error: any) {
      setResponse({ status: 'Error', data: error.message });
    } finally {
      setLoading(false);
    }
  };

  const handleGet = () => executeRequest('GET', 'comments');
  const handleGetById = () => executeRequest('GET', `comments/${resourceId}`);
  const handlePost = () => executeRequest('POST', 'comments', { text: 'New comment from HTTP client!', articleId: 1 });
  const handlePut = () => executeRequest('PUT', `comments/${resourceId}`, { text: 'Updated comment text.' });
  const handleDelete = () => executeRequest('DELETE', `comments/${resourceId}`);

  return (
    <div className="container mx-auto px-4 py-8 md:py-12">
      <h1 className="font-headline text-3xl md:text-4xl font-bold mb-8">API HTTP Client</h1>
      <Card>
        <CardHeader>
          <CardTitle>Test API Endpoints</CardTitle>
          <CardDescription>Use this client to interact with the `/api/comments` endpoints.</CardDescription>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="get" className="w-full">
            <TabsList className="grid w-full grid-cols-2 md:grid-cols-5">
              <TabsTrigger value="get">GET All</TabsTrigger>
              <TabsTrigger value="get-id">GET by ID</TabsTrigger>
              <TabsTrigger value="post">POST</TabsTrigger>
              <TabsTrigger value="put">PUT</TabsTrigger>
              <TabsTrigger value="delete">DELETE</TabsTrigger>
            </TabsList>
            
            <div className="mt-4 p-4 border rounded-md min-h-[100px]">
                <div className="flex items-center gap-4 mb-4">
                    <label htmlFor="resource-id" className="text-sm font-medium">Resource ID:</label>
                    <Input id="resource-id" value={resourceId} onChange={e => setResourceId(e.target.value)} className="w-24" />
                </div>
                <TabsContent value="get">
                    <Button onClick={handleGet} disabled={loading}>GET /api/comments</Button>
                </TabsContent>
                <TabsContent value="get-id">
                    <Button onClick={handleGetById} disabled={loading}>GET /api/comments/{resourceId}</Button>
                </TabsContent>
                <TabsContent value="post">
                    <Button onClick={handlePost} disabled={loading}>POST /api/comments</Button>
                    <p className="text-sm text-muted-foreground mt-2">Body: {`{ text: 'New comment...', articleId: 1 }`}</p>
                </TabsContent>
                <TabsContent value="put">
                    <Button onClick={handlePut} disabled={loading}>PUT /api/comments/{resourceId}</Button>
                     <p className="text-sm text-muted-foreground mt-2">Body: {`{ text: 'Updated comment text.' }`}</p>
                </TabsContent>
                <TabsContent value="delete">
                    <Button onClick={handleDelete} variant="destructive" disabled={loading}>DELETE /api/comments/{resourceId}</Button>
                </TabsContent>
            </div>
          </Tabs>

          <div className="mt-6">
            <h3 className="font-semibold mb-2">Response</h3>
            <ScrollArea className="h-72 w-full rounded-md border">
              <pre className="p-4 text-sm">
                {loading ? 'Loading...' : JSON.stringify(response, null, 2) || 'Click a button to make a request.'}
              </pre>
            </ScrollArea>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
