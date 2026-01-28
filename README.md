# NEPSE AI Analyzer 🚀

AI-powered Nepal Stock Exchange analysis platform with real-time data, AI recommendations, and interactive charts.

## Features

- 📊 Real-time NEPSE market data scraping from ShareSansar
- 🤖 Gemini AI-powered stock recommendations (BUY/SELL/HOLD)
- 📈 Interactive charts with Recharts
- 💬 AI Chatbot for market queries
- 📰 News sentiment analysis
- 🔐 Google OAuth integration (Optional)
- 🌙 Dark mode with neon trading theme
- 📱 Fully responsive design

## Quick Start

### Prerequisites
- Node.js 18+ 
- npm or yarn
- Gemini API key from [Google AI Studio](https://makersuite.google.com/app/apikey)

### Installation

1. Clone the repository:
\\\ash
git clone <your-repo-url>
cd nepse-ai-analyzer
\\\

2. Install dependencies:
\\\ash
npm install
\\\

3. Set up environment variables:
\\\ash
cp .env.example .env.local
\\\

Edit \.env.local\ and add your:
- \GEMINI_API_KEY\
- Optional: Google OAuth credentials

4. Run the development server:
\\\ash
npm run dev
\\\

5. Open [http://localhost:3000](http://localhost:3000)

## Deployment on Vercel

1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Import your repository
4. Add environment variables in Vercel dashboard
5. Deploy!

### Vercel Environment Variables:
- \GEMINI_API_KEY\
- \GOOGLE_CLIENT_ID\ (optional)
- \GOOGLE_CLIENT_SECRET\ (optional)
- \NEXTAUTH_SECRET\ (optional)
- \NEXTAUTH_URL\ (optional)

## Project Structure

\\\
nepse-ai-analyzer/
├── app/                    # Next.js 14 app router
│   ├── api/               # API routes
│   │   ├── scrape/        # ShareSansar scraper
│   │   └── gemini/        # Gemini AI integration
│   ├── dashboard/         # Dashboard page
│   ├── stocks/           # Stock explorer
│   └── ...
├── components/            # React components
│   ├── ui/               # Reusable UI components
│   ├── charts/           # Chart components
│   └── ...
├── lib/                  # Utility functions
├── types/                # TypeScript types
└── public/               # Static assets
\\\

## API Routes

### \GET /api/scrape?type=floorsheet\
Scrapes live trading data from ShareSansar

### \GET /api/scrape?type=indices\
Scrapes NEPSE indices data

### \GET /api/scrape?type=news\
Scrapes latest market news

### \POST /api/gemini\
Sends market data to Gemini AI for analysis

## Data Sources

- **ShareSansar**: Primary data source for stock prices, volumes, indices
- **Google Gemini AI**: For market analysis and recommendations
- **News APIs**: Market news and sentiment analysis

## Rate Limiting

- Scraping: 30-second cache to prevent rate limiting
- Gemini API: Cached responses for 1 minute
- Vercel limits: Optimized for serverless functions

## Disclaimer

⚠️ **This is not financial advice.** The application provides AI-generated insights for educational and informational purposes only. Always consult with a qualified financial advisor before making investment decisions.

## License

MIT
