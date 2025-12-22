'use server';

/**
 * @fileOverview Generates a sticker from a user-uploaded photo.
 *
 * - generateMoodSticker - A function that generates the mood sticker.
 * - GenerateMoodStickerInput - The input type for the generateMoodSticker function.
 * - GenerateMoodStickerOutput - The return type for the generateMoodSticker function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateMoodStickerInputSchema = z.object({
  photoDataUri: z
    .string()
    .describe(
      'A photo to use as the base for generating mood stickers, as a data URI that must include a MIME type and use Base64 encoding. Expected format: \'data:<mimetype>;base64,<encoded_data>\'.' // prettier-ignore
    ),
});
export type GenerateMoodStickerInput = z.infer<typeof GenerateMoodStickerInputSchema>;

const GenerateMoodStickerOutputSchema = z.object({
  stickerDataUri: z.string().describe('A data URI representing the mood sticker.'),
});
export type GenerateMoodStickerOutput = z.infer<typeof GenerateMoodStickerOutputSchema>;

export async function generateMoodSticker(input: GenerateMoodStickerInput): Promise<GenerateMoodStickerOutput> {
  return generateMoodStickerFlow(input);
}

const generateMoodStickerPrompt = ai.definePrompt({
  name: 'generateMoodStickerPrompt',
  input: {schema: z.object({photoDataUri: z.string(), mood: z.string()})},
  output: {schema: z.object({stickerDataUri: z.string().describe('A data URI representing the mood sticker.')})},
  prompt: `Generate a chubby-style sticker depicting the following mood: {{{mood}}}. The sticker should be based on the style of the person in this photo: {{media url=photoDataUri}}. Use vibrant pastel colors.`,
  model: 'googleai/imagen-4.0-fast-generate-001',
});

const generateMoodStickerFlow = ai.defineFlow(
  {
    name: 'generateMoodStickerFlow',
    inputSchema: GenerateMoodStickerInputSchema,
    outputSchema: GenerateMoodStickerOutputSchema,
  },
  async (input) => {
    const result = await generateMoodStickerPrompt({
        photoDataUri: input.photoDataUri,
        mood: 'happy',
    });

    const stickerDataUri = result.output?.stickerDataUri;
    
    if (!stickerDataUri) {
        throw new Error('Sticker generation failed to produce an output.');
    }

    return { stickerDataUri };
  }
);
