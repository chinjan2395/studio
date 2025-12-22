import { generateMoodSticker } from '@/ai/flows/generate-mood-stickers';
import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
  try {
    const { photoDataUri } = await req.json();
    const result = await generateMoodSticker({ photoDataUri });
    return NextResponse.json({ sticker: result.stickerDataUri });
  } catch (error: any) {
    console.error('Sticker generation failed:', error);
    return NextResponse.json(
      {
        error:
          'An unexpected error occurred while generating the sticker. Please try again later. '
          + error.message,
      },
      { status: 500 }
    );
  }
}