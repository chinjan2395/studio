'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Download, Share2, RotateCcw } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import { dataURIToFile } from '@/lib/utils';

type StickerDisplayProps = {
  sticker: string;
  onStartOver: () => void;
};

export default function StickerDisplay({ sticker, onStartOver }: StickerDisplayProps) {
  const { toast } = useToast();

  const handleSave = () => {
    try {
      const link = document.createElement('a');
      link.href = sticker;
      link.download = 'chubbymoji-sticker.png';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } catch (error) {
      toast({
        title: 'Save Failed',
        description: 'Could not save the sticker. Please try again.',
        variant: 'destructive',
      });
    }
  };

  const handleShare = async () => {
    const file = dataURIToFile(sticker, 'sticker.png');
    if (file && navigator.share) {
      try {
        await navigator.share({
          title: 'My ChubbyMoji Sticker!',
          text: 'Check out this sticker I made with ChubbyMoji!',
          files: [file],
        });
      } catch (error) {
        // This error is thrown if the user cancels the share dialog.
        // We can safely ignore it.
      }
    } else {
      toast({
        title: 'Sharing not supported',
        description:
          'Your browser does not support sharing files. Please save the image and share it manually.',
      });
    }
  };

  return (
    <Card className="w-full max-w-sm text-center shadow-lg transition-all duration-300 hover:shadow-xl border-0 animate-fade-in">
        <CardHeader>
            <CardTitle className="font-headline text-3xl sm:text-4xl">Your Sticker is Ready!</CardTitle>
            <CardDescription>Save your new sticker or share it with friends.</CardDescription>
        </CardHeader>
        <CardContent className="p-6 flex flex-col items-center gap-6">
            <div className="relative w-64 h-64 rounded-lg overflow-hidden shadow-lg bg-white">
                 <Image src={sticker} alt="Generated Sticker" fill sizes="64vw" className="object-cover" />
            </div>
            <div className="flex gap-2 flex-wrap justify-center">
                <Button onClick={handleSave}><Download /> Save</Button>
                <Button onClick={handleShare} variant="outline"><Share2 /> Share</Button>
                <Button onClick={onStartOver} variant="secondary"><RotateCcw /> Start Over</Button>
            </div>
        </CardContent>
    </Card>
  );
}
