'use client';

import { Smile } from 'lucide-react';

export default function LoadingState() {
  return (
    <div
      className="flex flex-col items-center justify-center gap-6 text-center p-8"
      role="status"
      aria-live="polite"
    >
      <div className="relative w-24 h-24">
        <Smile className="w-24 h-24 text-accent/50 animate-pulse" />
        <div className="absolute inset-0 border-4 border-primary rounded-full animate-spin border-t-transparent"></div>
      </div>
      <div className="space-y-2">
        <h2 className="text-3xl font-bold font-headline text-primary">
          Creating Your ChubbyMoji!
        </h2>
        <p className="text-muted-foreground max-w-sm">
          Our AI is working its magic. Your personalized sticker pack will be
          ready in a jiffy!
        </p>
      </div>
    </div>
  );
}
