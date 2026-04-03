"use server";
import { NextRequest, NextResponse } from "next/server";
import OpenAI from "openai";

export async function POST(req: NextRequest) {
  try {
    const { numItems, cuisineType, priceRange, targetCustomer, ingredientCosts, prepComplexity, seasonality } = await req.json();
    const openai = new OpenAI({ baseURL: "https://api.deepseek.com/v1", apiKey: process.env.OPENAI_API_KEY });
    const userContent = `Generate a comprehensive restaurant menu engineering report.

**Inputs:**
- Number of menu items: ${numItems}
- Cuisine type: ${cuisineType}
- Price range: ${priceRange}
- Target customer: ${targetCustomer || "General audience"}
- Ingredient costs: ${ingredientCosts || "Not provided"}
- Prep complexity: ${prepComplexity}
- Seasonality: ${seasonality}

Please generate a detailed report covering ALL of the following sections:

## 1. Menu Item Profitability Ranking
Rank the menu items by profit margin (high to low) with estimated food cost percentages.

## 2. Star / Dog / Puzzle / Plowhorse Classification
Classify menu items using the menu engineering matrix:
- **Stars**: High popularity, high margin — promote aggressively
- **Plow Horses**: High popularity, low margin — optimize or reprice
- **Puzzles**: Low popularity, high margin — increase awareness
- **Dogs**: Low popularity, low margin — reconsider or remove

## 3. Pricing Recommendations
Suggested menu prices for each item category to achieve target food cost percentages (typically 28-32%).

## 4. Item Placement Strategy
Where to place high-profit items on the menu (eye-trak pattern: top-left, bottom-right, boxed sections).

## 5. Seasonal Rotation Plan
Quarterly or seasonal menu changes to leverage ingredient cost fluctuations and customer preferences.

Format as clean markdown with clear headers, tables where appropriate, and actionable recommendations.`;
    const completion = await openai.chat.completions.create({
      model: "deepseek-chat",
      messages: [
        { role: "system", content: "You are an expert restaurant menu engineering consultant with deep knowledge of the Cornell Menu Engineering model, food cost optimization, hospitality marketing, and culinary operations. Provide detailed, actionable, and professional reports." },
        { role: "user", content: userContent },
      ],
      temperature: 0.7,
      max_tokens: 2500,
    });
    return NextResponse.json({ output: completion.choices[0].message.content });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
