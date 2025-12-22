'use client';

import { useState, useRef } from 'react';
import Image from 'next/image';
import { Download, Share2, RotateCcw } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import StickerModal from './sticker-modal';
import { useToast } from '@/hooks/use-toast';
import { dataURIToFile } from '@/lib/utils';

type StickerGridProps = {
  stickers: string[];
  onStartOver: () => void;
};

export default function StickerGrid({ stickers, onStartOver }: StickerGridProps) {
  const [selectedSticker, setSelectedSticker] = useState<string | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const { toast } = useToast();

  const generateGridImage = async (format: 'dataURL' | 'file'): Promise<string | File | null> => {
    setIsProcessing(true);
    try {
      const canvas = document.createElement('canvas');
      const ctx = canvas.getContext('2d');
      if (!ctx) return null;

      const firstImage = await new Promise<HTMLImageElement>((resolve, reject) => {
        const img = new window.Image();
        img.onload = () => resolve(img);
        img.onerror = reject;
        img.crossOrigin = 'anonymous';
        img.src = stickers[0];
      });
      const stickerSize = firstImage.width;
      const gap = Math.round(stickerSize * 0.05);
      const cols = 3;
      canvas.width = cols * stickerSize + (cols - 1) * gap;
      canvas.height = cols * stickerSize + (cols - 1) * gap;
      ctx.fillStyle = 'white';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      const imagePromises = stickers.map(src => new Promise<HTMLImageElement>((resolve, reject) => {
        const img = new window.Image();
        img.onload = () => resolve(img);
        img.onerror = reject;
        img.crossOrigin = 'anonymous';
        img.src = src;
      }));
      
      const images = await Promise.all(imagePromises);
      images.forEach((img, index) => {
        const row = Math.floor(index / cols);
        const col = index % cols;
        const x = col * (stickerSize + gap);
        const y = row * (stickerSize + gap);
        ctx.drawImage(img, x, y, stickerSize, stickerSize);
      });

      if (format === 'dataURL') {
        return canvas.toDataURL('image/png');
      } else {
        return new Promise(resolve => {
          canvas.toBlob(blob => {
            if (blob) {
              resolve(new File([blob], 'chubbymoji-grid.png', { type: 'image/png' }));
            } else {
              resolve(null);
            }
          }, 'image/png');
        });
      }
    } catch (error) {
        console.error('Error generating grid image:', error);
        toast({ title: 'Error processing grid', description: 'Could not create the grid image.', variant: 'destructive' });
        return null;
    } finally {
        setIsProcessing(false);
    }
  };

  const handleSaveGrid = async () => {
    const dataUrl = await generateGridImage('dataURL') as string;
    if (dataUrl) {
      const link = document.createElement('a');
      link.href = dataUrl;
      link.download = 'chubbymoji-grid.png';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
  };

  const handleShareGrid = async () => {
    if (navigator.share) {
      const file = await generateGridImage('file') as File;
      if (file) {
        try {
          await navigator.share({
            title: 'My ChubbyMoji Grid!',
            text: 'Check out this sticker grid I made with ChubbyMoji!',
            files: [file],
          });
        } catch (error) {
          // Ignores abort error
        }
      }
    } else {
      toast({ title: 'Sharing not supported', description: 'Your browser does not support sharing files. Please save and share manually.' });
    }
  };

  return (
    <div className="w-full max-w-4xl animate-fade-in">
      <div className="flex flex-wrap gap-4 justify-center sm:justify-between items-center mb-6">
        <h2 className="text-3xl font-bold font-headline text-center sm:text-left">Your ChubbyMoji Pack!</h2>
        <div className="flex gap-2 flex-wrap justify-center">
          <Button onClick={handleSaveGrid} disabled={isProcessing}><Download /> {isProcessing ? "Processing..." : "Save Grid"}</Button>
          <Button onClick={handleShareGrid} variant="outline" disabled={isProcessing}><Share2 /> Share</Button>
          <Button onClick={onStartOver} variant="secondary"><RotateCcw /> Start Over</Button>
        </div>
      </div>
      <Card className="shadow-lg bg-card/50">
        <CardContent className="p-2 sm:p-4">
          <div className="grid grid-cols-3 gap-1 sm:gap-2">
            {stickers.map((sticker, index) => (
              <div
                key={index}
                className="aspect-square relative rounded-md overflow-hidden cursor-pointer transform transition-transform duration-200 hover:scale-125 hover:z-10 shadow-md hover:shadow-xl"
                onClick={() => setSelectedSticker(sticker)}
              >
                <Image src={sticker} alt={`Sticker ${index + 1}`} fill sizes="(max-width: 768px) 30vw, 10vw" className="object-cover bg-white" />
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
      {selectedSticker && (
        <StickerModal sticker={selectedSticker} onClose={() => setSelectedSticker(null)} />
      )}
    </div>
  );
}
