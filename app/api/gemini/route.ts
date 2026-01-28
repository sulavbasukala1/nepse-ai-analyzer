import { NextResponse } from 'next/server'
import { GoogleGenerativeAI } from '@google/generative-ai'

export const dynamic = 'force-dynamic'

const SYSTEM_PROMPT = \You are a professional NEPSE stock market analyst AI agent.
Analyze Nepal Stock Exchange data including price trends, volume, turnover, broker activity, indices, and related news sentiment.
Return the best BUY, SELL, and HOLD stocks with clear reasoning, risk level, and confidence score.
Always match recommendations with relevant news.
Do not hallucinate. If data is missing, say so.\

export async function POST(request: Request) {
  try {
    const apiKey = process.env.GEMINI_API_KEY
    if (!apiKey) {
      return NextResponse.json(
        { error: 'Gemini API key not configured' },
        { status: 500 }
      )
    }
    
    const body = await request.json()
    const { marketData, query } = body
    
    const genAI = new GoogleGenerativeAI(apiKey)
    const model = genAI.getGenerativeModel({ model: 'gemini-pro' })
    
    let prompt
    if (query) {
      // Chatbot query
      prompt = \\

User Question: \

Market Data Context:
\

Provide a helpful, accurate response to the user's question based on the market data.\
    } else {
      // Analysis request
      prompt = \\

Analyze the following NEPSE market data and recommend the best buy/sell opportunities right now:

\

Format your response as JSON with this structure:
{
  "analysis": "Overall market analysis summary",
  "recommendations": {
    "buy": [
      {
        "symbol": "STOCK_SYMBOL",
        "reason": "Detailed reasoning",
        "riskLevel": "low/medium/high",
        "confidence": 0-100,
        "relatedNews": []
      }
    ],
    "sell": [...],
    "hold": [...]
  },
  "marketSentiment": "bullish/bearish/neutral",
  "timestamp": "current timestamp"
}\
    }
    
    const result = await model.generateContent(prompt)
    const response = await result.response
    const text = response.text()
    
    // Try to parse JSON if it's in JSON format
    try {
      const jsonMatch = text.match(/\{[\s\S]*\}/)
      if (jsonMatch) {
        const jsonResponse = JSON.parse(jsonMatch[0])
        return NextResponse.json({
          success: true,
          ...jsonResponse,
          rawText: text
        })
      }
    } catch (e) {
      // If not JSON, return as text
    }
    
    return NextResponse.json({
      success: true,
      response: text,
      rawText: text
    })
    
  } catch (error) {
    console.error('Gemini API error:', error)
    return NextResponse.json(
      {
        success: false,
        error: 'Failed to get AI analysis',
        message: error instanceof Error ? error.message : 'Unknown error'
      },
      { status: 500 }
    )
  }
}
