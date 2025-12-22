'use server';

import { generateMoodSticker } from '@/ai/flows/generate-mood-stickers';

export async function generateStickerAction(photoDataUri: string) {
  try {
    const { stickerDataUri } = await generateMoodSticker({ photoDataUri });
    return { sticker: stickerDataUri };
  } catch (e: any) {
    console.error(e);
    return { error: e.message || 'Failed to generate sticker.' };
  }
}
