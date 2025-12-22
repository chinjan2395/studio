'use server';

import { analyzeImage } from '@/ai/flows/generate-mood-stickers';

export async function generateStickerAction(photoDataUri: string) {
  try {
    const { analysis } = await analyzeImage({ photoDataUri });
    return { analysis };
  } catch (e: any) {
    console.error(e);
    return { error: e.message || 'Failed to analyze image.' };
  }
}
