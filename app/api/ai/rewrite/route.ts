import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    const { text } = await request.json();

    if (!text) {
      return NextResponse.json({ error: 'No text provided' }, { status: 400 });
    }

    // --- MOCKED AI RESPONSE ---
    // In a real scenario, you would call the Gemini API here.
    // For now, we'll just append "(AI Optimized)" to the text.
    const optimizedText = `${text} (AI Optimized)`;
    // --- END MOCKED AI RESPONSE ---

    return NextResponse.json({ optimizedText });

  } catch (error) {
    console.error('Error in AI rewrite:', error);
    return NextResponse.json({ error: 'Failed to rewrite text' }, { status: 500 });
  }
}
