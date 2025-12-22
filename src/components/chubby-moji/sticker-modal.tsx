'use client';

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
  DialogDescription,
} from '@/components/ui/dialog';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Download, Share2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { dataURIToFile } from '@/lib/utils';

type StickerModalProps = {
  sticker: string;
  onClose: () => void;
};

export default function StickerModal({ sticker, onClose }: StickerModalProps) {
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
    <Dialog open={true} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Your Sticker</DialogTitle>
          <DialogDescription>
            Save your new sticker or share it with friends!
          </DialogDescription>
        </DialogHeader>
        <div className="flex justify-center p-4">
          <Image
            src={sticker}
            alt="Generated Sticker"
            width={256}
            height={256}
            className="rounded-lg shadow-lg bg-white"
          />
        </div>
        <DialogFooter className="sm:justify-center gap-2">
          <Button onClick={handleSave}>
            <Download /> Save
          </Button>
          <Button onClick={handleShare} variant="outline">
            <Share2 /> Share
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
