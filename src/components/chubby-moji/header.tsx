'use client';

import { SmilePlus } from 'lucide-react';

export default function Header() {
  return (
    <header className="py-4 px-4 sm:px-6 md:px-8 bg-background/80 backdrop-blur-sm sticky top-0 z-50 border-b">
      <div className="flex items-center gap-3">
        <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
          <SmilePlus className="w-5 h-5 text-primary-foreground" />
        </div>
        <h1 className="text-2xl font-bold font-headline text-gray-800 dark:text-gray-200">
          ChubbyMoji
        </h1>
      </div>
    </header>
  );
}
