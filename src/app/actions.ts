'use server';

import { generateMoodSticker } from '@/ai/flows/generate-mood-stickers';

export async function generateStickerAction(photoDataUri: string) {
  try {
    const result = await generateMoodSticker({ photoDataUri });
    return { sticker: result.stickerDataUri, error: null };
  } catch (error) {
    console.error('Sticker generation failed:', error);
    // Provide a more user-friendly error message.
    return {
      sticker: null,
      error: 'An unexpected error occurred while generating the sticker. Please try again later.',
    };
  }
}
