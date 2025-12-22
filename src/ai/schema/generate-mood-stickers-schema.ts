/**
 * @fileOverview Schemas and types for the mood sticker generation flow.
 *
 * - GenerateMoodStickerInputSchema - The Zod schema for the input of the generateMoodSticker function.
 * - GenerateMoodStickerInput - The input type for the generateMoodSticker function.
 * - GenerateMoodStickerOutputSchema - The Zod schema for the output of the generateMoodSticker function.
 * - GenerateMoodStickerOutput - The return type for the generateMoodSticker function.
 */

import {z} from 'genkit';

export const GenerateMoodStickerInputSchema = z.object({
  photoDataUri: z
    .string()
    .describe(
      "A photo to use as the base for generating mood stickers, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'." // prettier-ignore
    ),
});
export type GenerateMoodStickerInput = z.infer<typeof GenerateMoodStickerInputSchema>;

export const GenerateMoodStickerOutputSchema = z.object({
  stickerDataUri: z.string().describe('A data URI representing the mood sticker.'),
});
export type GenerateMoodStickerOutput = z.infer<typeof GenerateMoodStickerOutputSchema>;
