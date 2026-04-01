"use server";
import { NextRequest, NextResponse } from "next/server";
import OpenAI from "openai";

export async function POST(req: NextRequest) {
  try {
    const { concept, cuisine, margin, guests, season, dietary } = await req.json();
    const openai = new OpenAI({ baseURL: "https://api.deepseek.com/v1", apiKey: process.env.OPENAI_API_KEY });
    const userContent = `Menu engineering: concept={concept}, cuisine={cuisine}, margin={margin}%, guests/day={guests}, season={season}, dietary={dietary}`;
    const completion = await openai.chat.completions.create({
      model: "deepseek-chat",
      messages: [
        { role: "system", content: "You are a restaurant menu engineering expert. Using Golden Circle framework and menu engineering principles (stars, plow horses, puzzles, dogs), design menus. Cover: menu psychology and anchoring, pricing strategy, plate cost optimization, item descriptions that sell, placement strategy, dietary labeling, seasonal rotation, and margin analysis." },
        { role: "user", content: userContent },
      ],
      temperature: 0.8,
      max_tokens: 2048,
    });
    return NextResponse.json({ output: completion.choices[0].message.content });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}