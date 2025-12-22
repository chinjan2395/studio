'use client';

import { useState } from 'react';
import Header from '@/components/chubby-moji/header';
import PhotoUpload from '@/components/chubby-moji/photo-upload';
import StickerGrid from '@/components/chubby-moji/sticker-grid';
import LoadingState from '@/components/chubby-moji/loading-state';
import { generateStickersAction } from '@/app/actions';
import { useToast } from '@/hooks/use-toast';

type AppState = 'initial' | 'loading' | 'generated';

export default function Home() {
  const [appState, setAppState] = useState<AppState>('initial');
  const [stickers, setStickers] = useState<string[]>([]);
  const { toast } = useToast();

  const handleGenerateStickers = async (photoDataUri: string) => {
    setAppState('loading');
    const result = await generateStickersAction(photoDataUri);

    if (result.error || !result.stickers) {
      toast({
        title: 'Oh no! Something went wrong.',
        description: result.error || "We couldn't generate your stickers. Please try another photo.",
        variant: 'destructive',
      });
      setAppState('initial');
    } else {
      setStickers(result.stickers);
      setAppState('generated');
    }
  };

  const handleStartOver = () => {
    setAppState('initial');
    setStickers([]);
  };

  const renderContent = () => {
    switch (appState) {
      case 'initial':
        return <PhotoUpload onGenerate={handleGenerateStickers} />;
      case 'loading':
        return <LoadingState />;
      case 'generated':
        return <StickerGrid stickers={stickers} onStartOver={handleStartOver} />;
      default:
        return <PhotoUpload onGenerate={handleGenerateStickers} />;
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-background font-body text-foreground">
      <Header />
      <main className="flex-grow flex flex-col items-center justify-center p-4 sm:p-6 md:p-8">
        <div className="w-full max-w-4xl flex-grow flex items-center justify-center">
          {renderContent()}
        </div>
      </main>
    </div>
  );
}
