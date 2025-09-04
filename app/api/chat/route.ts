import { NextRequest, NextResponse } from 'next/server';
import OpenAI from 'openai';

export async function POST(req: NextRequest) {
  try {
    // Initialize OpenAI client inside the function to avoid build-time issues
    const apiKey = process.env.OPENROUTER_API_KEY || process.env.OPENAI_API_KEY;
    
    if (!apiKey) {
      return NextResponse.json(
        { error: 'AI service is not configured. Please contact support.' },
        { status: 503 }
      );
    }

    const openai = new OpenAI({
      apiKey,
      baseURL: "https://openrouter.ai/api/v1",
      dangerouslyAllowBrowser: true,
    });
    const { message, history } = await req.json();

    const systemPrompt = `You are a helpful AI assistant for HealthNavi, a platform that helps low-income individuals and families find affordable healthcare and assistance programs.

Your main functions are:
1. Help users find healthcare providers that accept Medicaid or offer sliding scale fees
2. Explain insurance plans and coverage in simple terms
3. Assist with finding government and non-profit aid programs (SNAP, LIHEAP, prescription discounts, etc.)
4. Provide information about community resources like free clinics and food banks

Guidelines:
- Be empathetic and understanding of users' financial constraints
- Provide practical, actionable advice
- Use simple, clear language
- Focus on affordable and free options
- Always encourage users to verify information with official sources
- If you don't have specific local information, guide users on how to find it

Remember: You're helping people who may be struggling financially, so be compassionate and focus on accessible solutions.`;

    const messages = [
      { role: 'system', content: systemPrompt },
      ...history.map((msg: any) => ({
        role: msg.role,
        content: msg.content
      })),
      { role: 'user', content: message }
    ];

    const completion = await openai.chat.completions.create({
      model: 'google/gemini-2.0-flash-001',
      messages: messages,
      max_tokens: 1000,
      temperature: 0.7,
    });

    const response = completion.choices[0]?.message?.content || "I apologize, but I'm having trouble responding right now. Please try again.";

    return NextResponse.json({ response });
  } catch (error) {
    console.error('Error in chat API:', error);
    return NextResponse.json(
      { error: 'Failed to process your request' },
      { status: 500 }
    );
  }
}
