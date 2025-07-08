import { NextResponse } from 'next/server';
import OpenAI from 'openai';
console.log("Loaded API KEY:", process.env.OPENAI_API_KEY ? "YES" : "NO");

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export async function POST(req) {
  try {
    const { message } = await req.json();
    console.log('User message:', message);

    const response = await openai.chat.completions.create({
      model: 'gpt-3.5-turbo', // or 'gpt-3.5-turbo'
      messages: [
        {
          role: 'system',
          content: 'You are a helpful chatbot for a food delivery website. Answer briefly.',
        },
        {
          role: 'user',
          content: message,
        },
      ],
    });

    const reply = response.choices?.[0]?.message?.content;
    console.log('Bot reply:', reply);

    if (!reply) {
      return NextResponse.json({ error: 'No reply from OpenAI' }, { status: 500 });
    }

    return NextResponse.json({ reply });
  } catch (error) {
    console.error('OpenAI API error:', error);
    return NextResponse.json({ error: 'Chatbot error' }, { status: 500 });
  }
}

export async function GET() {
  return NextResponse.json({ message: 'API is working' });
}
