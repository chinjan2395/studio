'use client';

import { RotateCcw } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';

type StickerDisplayProps = {
  analysis: string;
  onStartOver: () => void;
};

export default function StickerDisplay({ analysis, onStartOver }: StickerDisplayProps) {

  return (
    <Card className="w-full max-w-sm text-center shadow-lg transition-all duration-300 hover:shadow-xl border-0 animate-fade-in">
        <CardHeader>
            <CardTitle className="font-headline text-3xl sm:text-4xl">Here's a fun fact!</CardTitle>
            <CardDescription>Our AI analyzed your photo and came up with this:</CardDescription>
        </CardHeader>
        <CardContent className="p-6 flex flex-col items-center gap-6">
            <blockquote className="relative w-full p-4 text-xl italic border-l-4 bg-muted text-muted-foreground rounded-r-lg">
                <p className="mb-0">{analysis}</p>
            </blockquote>
            <div className="flex gap-2 flex-wrap justify-center">
                <Button onClick={onStartOver} variant="secondary"><RotateCcw /> Start Over</Button>
            </div>
        </CardContent>
    </Card>
  );
}
