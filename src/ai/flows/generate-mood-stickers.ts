'use server';

/**
 * @fileOverview Generates a sticker from a user-uploaded photo.
 *
 * - generateMoodSticker - A function that generates the mood sticker.
 */

import {ai} from '@/ai/genkit';
import { GenerateMoodStickerInput, GenerateMoodStickerInputSchema, GenerateMoodStickerOutput, GenerateMoodStickerOutputSchema } from '@/ai/schema/generate-mood-stickers-schema';

export async function generateMoodSticker(input: GenerateMoodStickerInput): Promise<GenerateMoodStickerOutput> {
  return generateMoodStickerFlow(input);
}

const generateMoodStickerFlow = ai.defineFlow(
  {
    name: 'generateMoodStickerFlow',
    inputSchema: GenerateMoodStickerInputSchema,
    outputSchema: GenerateMoodStickerOutputSchema,
  },
  async (input) => {
    const { media } = await ai.generate({
      model: 'googleai/gemini-1.5-flash',
      prompt: [
        {text: 'Generate a chubby-style sticker depicting a happy mood, based on the person in this photo.'},
        {media: {url: input.photoDataUri}}
      ]
    });

    const stickerDataUri = media?.url;
    
    if (!stickerDataUri) {
        throw new Error('Sticker generation failed to produce an output.');
    }

    return { stickerDataUri };
  }
);
