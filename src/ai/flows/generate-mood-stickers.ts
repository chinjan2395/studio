'use server';

/**
 * @fileOverview Generates a textual analysis from a user-uploaded photo.
 *
 * - analyzeImage - A function that analyzes the image.
 */

import {ai} from '@/ai/genkit';
import { AnalyzeImageInput, AnalyzeImageInputSchema, AnalyzeImageOutput, AnalyzeImageOutputSchema } from '@/ai/schema/analyze-image-schema';

export async function analyzeImage(input: AnalyzeImageInput): Promise<AnalyzeImageOutput> {
  return analyzeImageFlow(input);
}

const analyzeImageFlow = ai.defineFlow(
  {
    name: 'analyzeImageFlow',
    inputSchema: AnalyzeImageInputSchema,
    outputSchema: AnalyzeImageOutputSchema,
  },
  async (input) => {
    const { text } = await ai.generate({
      model: 'googleai/gemini-1.5-flash',
      prompt: [
        {text: 'Analyze the person in this photo and provide a short, unique, and interesting observation about them in a single sentence.'},
        {media: {url: input.photoDataUri}}
      ]
    });

    const analysis = text();
    
    if (!analysis) {
        throw new Error('Image analysis failed to produce an output.');
    }

    return { analysis };
  }
);
