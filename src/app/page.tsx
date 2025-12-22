'use client';

import { useState, useTransition } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import Header from '@/components/chubby-moji/header';
import PhotoUpload from '@/components/chubby-moji/photo-upload';
import StickerDisplay from '@/components/chubby-moji/sticker-display';
import LoadingState from '@/components/chubby-moji/loading-state';
import { generateStickerAction } from '@/app/actions';
import { useToast } from '@/hooks/use-toast';

type AppState = 'initial' | 'loading' | 'generated';

export default function Home() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const stickerParam = searchParams.get('sticker');
  
  const getInitialState = (): AppState => {
    if (stickerParam) {
      return 'generated';
    }
    return 'initial';
  };

  const [appState, setAppState] = useState<AppState>(getInitialState());
  const [sticker, setSticker] = useState<string>(stickerParam || '');
  const [isPending, startTransition] = useTransition();
  const { toast } = useToast();

  const handleGenerateSticker = async (photoDataUri: string) => {
    setAppState('loading');
    startTransition(async () => {
      const result = await generateStickerAction(photoDataUri);

      if (result.error || !result.sticker) {
        toast({
          title: 'Oh no! Something went wrong.',
          description: result.error,
          variant: 'destructive',
        });
        setAppState('initial');
        router.push('/');
      } else {
        setSticker(result.sticker);
        setAppState('generated');
        router.push(`/?sticker=${encodeURIComponent(result.sticker)}`);
      }
    });
  };

  const handleStartOver = () => {
    setAppState('initial');
    setSticker('');
    router.push('/');
  };

  const renderContent = () => {
    switch (appState) {
      case 'initial':
        return <PhotoUpload onGenerate={handleGenerateSticker} />;
      case 'loading':
        return <LoadingState />;
      case 'generated':
        return <StickerDisplay sticker={sticker} onStartOver={handleStartOver} />;
      default:
        return <PhotoUpload onGenerate={handleGenerateSticker} />;
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-background font-body text-foreground">
      <Header />
      <main className="flex-grow flex flex-col items-center justify-center p-4 sm:p-6 md:p-8">
        <div className="w-full max-w-lg flex-grow flex items-center justify-center">
          {renderContent()}
        </div>
      </main>
    </div>
  );
}
