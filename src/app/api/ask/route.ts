import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
    try {
        const { model, prompt, apiKey, systemPrompt } = await req.json();

        if (!apiKey) {
            return NextResponse.json({ error: 'API Key is required' }, { status: 400 });
        }

        switch (model) {
            case 'openai':
                return await callOpenAI(prompt, apiKey, systemPrompt);
            case 'claude':
                return await callClaude(prompt, apiKey, systemPrompt);
            case 'gemini':
                return await callGemini(prompt, apiKey, systemPrompt);
            case 'cohere':
                return await callCohere(prompt, apiKey, systemPrompt);
            default:
                return NextResponse.json({ error: 'Invalid model' }, { status: 400 });
        }
    } catch (error: any) {
        return NextResponse.json({ error: error.message || 'Internal Server Error' }, { status: 500 });
    }
}

async function callOpenAI(prompt: string, apiKey: string, systemPrompt?: string) {
    try {
        const messages = [];
        if (systemPrompt) messages.push({ role: 'system', content: systemPrompt });
        messages.push({ role: 'user', content: prompt });

        const response = await fetch('https://api.openai.com/v1/chat/completions', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${apiKey}`,
            },
            body: JSON.stringify({
                model: 'gpt-4o',
                messages,
            }),
        });

        const data = await response.json();
        if (!response.ok) throw new Error(data.error?.message || 'OpenAI API Error');
        return NextResponse.json({ content: data.choices[0].message.content });
    } catch (err: any) {
        return NextResponse.json({ error: err.message }, { status: 500 });
    }
}

async function callClaude(prompt: string, apiKey: string, systemPrompt?: string) {
    try {
        const body: any = {
            model: 'claude-3-5-sonnet-20240620',
            max_tokens: 1024,
            messages: [{ role: 'user', content: prompt }],
        };

        if (systemPrompt) body.system = systemPrompt;

        const response = await fetch('https://api.anthropic.com/v1/messages', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'x-api-key': apiKey,
                'anthropic-version': '2023-06-01',
            },
            body: JSON.stringify(body),
        });

        const data = await response.json();
        if (!response.ok) throw new Error(data.error?.message || 'Claude API Error');
        return NextResponse.json({ content: data.content[0].text });
    } catch (err: any) {
        return NextResponse.json({ error: err.message }, { status: 500 });
    }
}

async function callGemini(prompt: string, apiKey: string, systemPrompt?: string) {
    try {
        const body: any = {
            contents: [{ parts: [{ text: prompt }] }],
        };

        if (systemPrompt) {
            body.systemInstruction = { parts: [{ text: systemPrompt }] };
        }

        const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(body),
        });

        const data = await response.json();
        if (!response.ok) throw new Error(data.error?.message || 'Gemini API Error');
        return NextResponse.json({ content: data.candidates[0].content.parts[0].text });
    } catch (err: any) {
        return NextResponse.json({ error: err.message }, { status: 500 });
    }
}

async function callCohere(prompt: string, apiKey: string, systemPrompt?: string) {
    try {
        const body: any = {
            message: prompt,
            model: 'command-r-plus-08-2024',
        };

        if (systemPrompt) body.preamble = systemPrompt;

        const response = await fetch('https://api.cohere.ai/v1/chat', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${apiKey}`,
            },
            body: JSON.stringify(body),
        });

        const data = await response.json();
        if (!response.ok) throw new Error(data.message || 'Cohere API Error');
        return NextResponse.json({ content: data.text });
    } catch (err: any) {
        return NextResponse.json({ error: err.message }, { status: 500 });
    }
}
