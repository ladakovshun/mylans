import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { articles, comments, users } from "@/lib/data";
import { BookOpen, MessageSquare, Users } from "lucide-react";
import ArticleViewsChart from "@/components/article-views-chart";

export default function DashboardPage() {
    return (
        <div className="container mx-auto px-4 py-8 md:py-12">
            <h1 className="font-headline text-3xl md:text-4xl font-bold mb-8">Dashboard</h1>

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 mb-8">
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Total Articles</CardTitle>
                        <BookOpen className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{articles.length}</div>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Total Comments</CardTitle>
                        <MessageSquare className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{comments.length}</div>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Total Users</CardTitle>
                        <Users className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{users.length}</div>
                    </CardContent>
                </Card>
            </div>
            
            <Card>
                <CardHeader>
                    <CardTitle className="font-headline text-xl">Article Views</CardTitle>
                </CardHeader>
                <CardContent>
                    <ArticleViewsChart initialArticles={articles} />
                </CardContent>
            </Card>
        </div>
    );
}
