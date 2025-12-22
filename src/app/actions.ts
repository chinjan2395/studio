'use server';

import { generateMoodStickers } from '@/ai/flows/generate-mood-stickers';

export async function generateStickersAction(photoDataUri: string) {
  try {
    const result = await generateMoodStickers({ photoDataUri });
    return { stickers: result.stickerGrid, error: null };
  } catch (error) {
    console.error('Sticker generation failed:', error);
    // Provide a more user-friendly error message.
    return {
      stickers: null,
      error: 'An unexpected error occurred while generating stickers. Please try again later.',
    };
  }
}
