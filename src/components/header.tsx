'use client';

import Link from 'next/link';
import {
  BookOpen,
  LayoutDashboard,
  LogIn,
  LogOut,
  Newspaper,
  Rocket,
  UploadCloud,
  User as UserIcon,
  Users,
} from 'lucide-react';
import { useAuth } from '@/contexts/auth-provider';
import type { Role } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

function UserNav() {
  const { user, login, logout } = useAuth();

  if (user.role === 'guest') {
    return (
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="ghost">
            <LogIn className="mr-2" />
            Login As
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent className="w-56" align="end">
          <DropdownMenuLabel>Simulate Login</DropdownMenuLabel>
          <DropdownMenuSeparator />
          <DropdownMenuGroup>
            <DropdownMenuItem onSelect={() => login('user')}>
              <UserIcon className="mr-2 h-4 w-4" />
              <span>User</span>
            </DropdownMenuItem>
            <DropdownMenuItem onSelect={() => login('moderator')}>
              <Users className="mr-2 h-4 w-4" />
              <span>Moderator</span>
            </DropdownMenuItem>
            <DropdownMenuItem onSelect={() => login('admin')}>
              <UserIcon className="mr-2 h-4 w-4" />
              <span>Admin</span>
            </DropdownMenuItem>
          </DropdownMenuGroup>
        </DropdownMenuContent>
      </DropdownMenu>
    );
  }

  return (
    <div className="flex items-center gap-4">
       <span className="text-sm text-muted-foreground hidden md:inline">
        Logged in as:
      </span>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="ghost" className="relative h-8 w-8 rounded-full">
            <Avatar className="h-9 w-9">
              <AvatarImage src={user.avatarUrl} alt={user.nickname} />
              <AvatarFallback>{user.nickname.charAt(0)}</AvatarFallback>
            </Avatar>
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent className="w-56" align="end" forceMount>
          <DropdownMenuLabel className="font-normal">
            <div className="flex flex-col space-y-1">
              <p className="text-sm font-medium leading-none">{user.nickname}</p>
              <p className="text-xs leading-none text-muted-foreground">
                {user.email}
              </p>
            </div>
          </DropdownMenuLabel>
          <DropdownMenuSeparator />
          <DropdownMenuItem onSelect={logout}>
            <LogOut className="mr-2 h-4 w-4" />
            <span>Log out</span>
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
}

export default function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center">
        <div className="mr-4 hidden md:flex">
          <Link href="/" className="mr-6 flex items-center space-x-2">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" className="h-6 w-6">
              <rect width="256" height="256" fill="none"></rect>
              <path d="M79.8,220.4a8.1,8.1,0,0,1-15.6-1.6L81.2,40.4a8.1,8.1,0,0,1,15.6,1.6Z" fill="currentColor"></path><path d="M191.8,38.8a8.1,8.1,0,0,0-15.6,1.6l17,178.4a8.1,8.1,0,0,0,15.6-1.6Z" fill="currentColor"></path>
            </svg>
            <span className="hidden font-bold sm:inline-block font-headline text-lg">
              Article Echo
            </span>
          </Link>
          <nav className="flex items-center space-x-6 text-sm font-medium">
            <Link href="/blog" className="transition-colors hover:text-primary">Blog</Link>
            <Link href="/dashboard" className="transition-colors hover:text-primary">Dashboard</Link>
            <Link href="/file-upload" className="transition-colors hover:text-primary">Uploads</Link>
            <Link href="/event-invitation" className="transition-colors hover:text-primary">Invite</Link>
             <Link href="/http-client" className="transition-colors hover:text-primary">HTTP</Link>
          </nav>
        </div>
        <div className="flex flex-1 items-center justify-between space-x-2 md:justify-end">
          <nav className="flex items-center gap-2">
            <Button variant="ghost" size="icon" asChild>
                <Link href="#">
                    <Newspaper className="h-5 w-5" />
                    <span className="sr-only">News</span>
                </Link>
            </Button>
          </nav>
          <div className="w-px h-6 bg-border mx-2" />
          <UserNav />
        </div>
      </div>
    </header>
  );
}
