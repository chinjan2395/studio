'use server';

/**
 * @fileOverview Generates a 9x9 grid of mood stickers from a user-uploaded photo.
 *
 * - generateMoodStickers - A function that generates the mood sticker grid.
 * - GenerateMoodStickersInput - The input type for the generateMoodStickers function.
 * - GenerateMoodStickersOutput - The return type for the generateMoodStickers function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const Moods = [
  'angry',
  'happy',
  'sad',
  'missed',
  'obsessed',
  'crying',
  'loved',
  'annoyed',
  'cheerful',
  'surprised',
  'sleepy',
  'excited',
  'silly',
  'worried',
  'disgusted',
  'hopeful',
  'grateful',
  'brave',
  'calm',
  'goofy',
  'mischievous',
  'shocked',
  'curious',
  'determined',
  'relaxed',
  'romantic',
  'energetic',
  'stubborn',
  'sarcastic',
  'shy',
  'nostalgic',
  'peaceful',
  'optimistic',
  'pessimistic',
  'dramatic',
  'mysterious',
  'whimsical',
  'rebellious',
  'impatient',
  'forgetful',
  'daring',
  'cozy',
  'comical',
  'clever',
  'bitter',
  'absurd',
  'adventurous',
  'gleeful',
  'gloomy',
  'graceful',
  'grumpy',
  'guilty',
  'hyper',
  'hysterical',
  'icy',
  'idealistic',
  'insecure',
  'insulting',
  'intense',
  'intrigued',
  'irritable',
  'isolated',
  'jolly',
  'joyful',
  'judgmental',
  'jumpy',
  'kind',
  'kooky',
  'lethargic',
  'lively',
  'lonely',
  'lost',
  'lucky',
  'mad',
  'manic',
  'melancholy',
  'merry',
  'mindful',
  'needy',
  'nervous',
  'noisy',
  'numb',
  'nutty',
];

const GenerateMoodStickersInputSchema = z.object({
  photoDataUri: z
    .string()
    .describe(
      'A photo to use as the base for generating mood stickers, as a data URI that must include a MIME type and use Base64 encoding. Expected format: \'data:<mimetype>;base64,<encoded_data>\'.' // prettier-ignore
    ),
});
export type GenerateMoodStickersInput = z.infer<typeof GenerateMoodStickersInputSchema>;

const GenerateMoodStickersOutputSchema = z.object({
  stickerGrid: z.array(z.string()).describe('An array of 81 data URIs representing the 9x9 grid of mood stickers.'),
});
export type GenerateMoodStickersOutput = z.infer<typeof GenerateMoodStickersOutputSchema>;

export async function generateMoodStickers(input: GenerateMoodStickersInput): Promise<GenerateMoodStickersOutput> {
  return generateMoodStickersFlow(input);
}

const generateMoodStickerPrompt = ai.definePrompt({
  name: 'generateMoodStickerPrompt',
  input: {schema: z.object({photoDataUri: z.string(), mood: z.string()})},
  output: {schema: z.object({stickerDataUri: z.string().describe('A data URI representing the mood sticker.')})},
  prompt: `Generate a chubby-style sticker depicting the following mood: {{{mood}}}. The sticker should be based on the style of the person in this photo: {{media url=photoDataUri}}. Use vibrant pastel colors.`,
});

const generateMoodStickersFlow = ai.defineFlow(
  {
    name: 'generateMoodStickersFlow',
    inputSchema: GenerateMoodStickersInputSchema,
    outputSchema: GenerateMoodStickersOutputSchema,
  },
  async input => {
    const stickerGrid: string[] = [];
    for (let i = 0; i < 81; i++) {
      const mood = Moods[i];
      const {output} = await generateMoodStickerPrompt({
        photoDataUri: input.photoDataUri,
        mood: mood,
      });
      stickerGrid.push(output!.stickerDataUri);
    }
    return {stickerGrid};
  }
);
