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
      model: 'googleai/gemini-1.5-flash-preview-0514',
      prompt: `Generate a chubby-style sticker depicting a happy mood. The sticker should be based on the style of the person in this photo: {{media url=photoDataUri}}. Use vibrant pastel colors. The output should be an image.`,
      input: {
          photoDataUri: input.photoDataUri
      }
    });

    const stickerDataUri = media?.url;
    
    if (!stickerDataUri) {
        throw new Error('Sticker generation failed to produce an output.');
    }

    return { stickerDataUri };
  }
);
