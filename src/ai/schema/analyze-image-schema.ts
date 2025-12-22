/**
 * @fileOverview Schemas and types for the image analysis flow.
 *
 * - AnalyzeImageInputSchema - The Zod schema for the input of the analyzeImage function.
 * - AnalyzeImageInput - The input type for the analyzeImage function.
 * - AnalyzeImageOutputSchema - The Zod schema for the output of the analyzeImage function.
 * - AnalyzeImageOutput - The return type for the analyzeImage function.
 */

import {z} from 'genkit';

export const AnalyzeImageInputSchema = z.object({
  photoDataUri: z
    .string()
    .describe(
      "A photo to use as the base for analysis, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'." // prettier-ignore
    ),
});
export type AnalyzeImageInput = z.infer<typeof AnalyzeImageInputSchema>;

export const AnalyzeImageOutputSchema = z.object({
  analysis: z.string().describe('A text analysis of the image.'),
});
export type AnalyzeImageOutput = z.infer<typeof AnalyzeImageOutputSchema>;
