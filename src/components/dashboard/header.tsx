
'use client';

import Logo from '@/components/logo';
import { ThemeToggle } from '@/components/theme-toggle';

export default function Header() {
  return (
    <header className="p-4 sm:px-6 lg:px-8 flex justify-between items-center border-b bg-background/50 backdrop-blur-md sticky top-0 z-50">
      <div className="flex items-center gap-3">
        <Logo className="h-8 w-8 text-primary" />
        <h1 className="text-2xl font-bold text-primary font-headline uppercase tracking-tighter italic">
          EduFocus Saga
        </h1>
      </div>
      <div className="flex items-center gap-4">
        <ThemeToggle />
      </div>
    </header>
  );
}
