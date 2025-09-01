"use client";

import { useEffect, type ReactNode } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/hooks/useAuth';
import { Loader2, Target } from 'lucide-react';

export default function AuthLayout({ children }: { children: ReactNode }) {
  const { user, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && user) {
      router.replace('/dashboard');
    }
  }, [user, loading, router]);

  if (loading || user) {
    return (
      <div className="flex h-screen w-full items-center justify-center bg-background">
        <Loader2 className="h-12 w-12 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="relative flex min-h-screen w-full flex-col items-center justify-center overflow-hidden p-4">
      <div className="absolute inset-0 -z-10 h-full w-full bg-background bg-[radial-gradient(theme(colors.border)_1px,transparent_1px)] [background-size:20px_20px]"></div>
      <div className="absolute -left-16 -top-16 z-0 h-48 w-48 rounded-full bg-accent/20 blur-3xl filter md:h-72 md:w-72"></div>
      <div className="absolute -right-16 -bottom-16 z-0 h-48 w-48 rounded-full bg-primary/20 blur-3xl filter md:h-72 md:w-72"></div>
      
      <div className="mb-8 flex flex-col items-center text-center">
        <div className="mb-4 flex items-center gap-3">
          <Target className="h-10 w-10 text-primary" />
          <h1 className="text-4xl font-bold text-foreground">Sniper Club</h1>
        </div>
        <p className="text-muted-foreground">Sua área de membros moderna e completa.</p>
      </div>
      
      {children}
    </div>
  );
}
