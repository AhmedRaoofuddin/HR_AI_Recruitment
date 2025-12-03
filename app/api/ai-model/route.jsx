import { QUESTIONS_PROMPT } from "@/services/Constants";
import { NextResponse } from "next/server";
import OpenAI from "openai";

// Get API key - trim any whitespace/BOM characters
const getApiKey = () => {
    const key = process.env.OPENAI_API_KEY;
    if (!key) return null;
    return key.trim().replace(/^\uFEFF/, '');
};

export async function POST(req) {
    const apiKey = getApiKey();
    
    // Check if API key exists
    if (!apiKey) {
        console.error("OPENAI_API_KEY is missing from environment variables");
        return NextResponse.json({ 
            error: "OpenAI API key not configured. Please add OPENAI_API_KEY to .env.local",
            content: null 
        }, { status: 500 });
    }

    const {jobPosition, jobDescription, duration, type} = await req.json();
    
    const FINAL_PROMPT = QUESTIONS_PROMPT
        .replace('{{jobTitle}}', jobPosition || 'Software Engineer')
        .replace('{{jobDescription}}', jobDescription || 'General software development role')
        .replace('{{duration}}', duration || '30 Min')
        .replace('{{type}}', type || 'Technical');

    console.log("Generating questions for:", jobPosition);
    console.log("API Key present:", apiKey ? "Yes (length: " + apiKey.length + ")" : "No");

    try {
        const openai = new OpenAI({
            apiKey: apiKey,
        });
        
        const completion = await openai.chat.completions.create({
            model: "gpt-4o-mini",
            messages: [
                { role: "user", content: FINAL_PROMPT }
            ],
            response_format: { type: "json_object" }
        });
        
        console.log("OpenAI response received successfully");
        const message = completion.choices[0].message;
        let content = message?.content || message?.Content || message;
        return NextResponse.json({ content });
    } catch(e) {
        console.error("OpenAI API Error:", e.message || e);
        return NextResponse.json({ 
            error: e.message || "Failed to generate questions",
            content: null 
        }, { status: 500 });
    }
}