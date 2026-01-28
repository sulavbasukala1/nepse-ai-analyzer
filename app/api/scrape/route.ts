import { NextResponse } from 'next/server'
import axios from 'axios'
import * as cheerio from 'cheerio'

export const dynamic = 'force-dynamic'
export const revalidate = 30 // Cache for 30 seconds

const USER_AGENT = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36'

async function fetchWithRetry(url: string, retries = 3): Promise<any> {
  for (let i = 0; i < retries; i++) {
    try {
      const response = await axios.get(url, {
        headers: {
          'User-Agent': USER_AGENT,
          'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,image/webp,*/*;q=0.8',
          'Accept-Language': 'en-US,en;q=0.5',
          'Referer': 'https://sharesansar.com/'
        },
        timeout: 10000
      })
      return response.data
    } catch (error) {
      if (i === retries - 1) throw error
      await new Promise(resolve => setTimeout(resolve, 2000 * (i + 1)))
    }
  }
}

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url)
    const type = searchParams.get('type') || 'floorsheet'
    
    let data
    switch (type) {
      case 'floorsheet':
        data = await scrapeFloorsheet()
        break
      case 'live':
        data = await scrapeLiveMarket()
        break
      case 'indices':
        data = await scrapeIndices()
        break
      case 'news':
        data = await scrapeNews()
        break
      default:
        data = await scrapeFloorsheet()
    }
    
    return NextResponse.json({
      success: true,
      timestamp: new Date().toISOString(),
      data
    })
    
  } catch (error) {
    console.error('Scraping error:', error)
    return NextResponse.json(
      { 
        success: false, 
        error: 'Failed to fetch data',
        message: error instanceof Error ? error.message : 'Unknown error'
      },
      { status: 500 }
    )
  }
}

async function scrapeFloorsheet() {
  const html = await fetchWithRetry('https://sharesansar.com/live-trading')
  const $ = cheerio.load(html)
  
  const stocks: any[] = []
  
  table.table tbody tr.each((i, row) => {
    const cols = .find('td')
    if (cols.length >= 9) {
      stocks.push({
        symbol: .text().trim(),
        ltp: parseFloat(.text().trim().replace(/,/g, '')),
        change: parseFloat(.text().trim().replace(/,/g, '')),
        changePercent: parseFloat(.text().trim().replace('%', '')),
        high: parseFloat(.text().trim().replace(/,/g, '')),
        low: parseFloat(.text().trim().replace(/,/g, '')),
        volume: parseInt(.text().trim().replace(/,/g, ''), 10),
        turnover: parseFloat(.text().trim().replace(/,/g, '')),
        transactions: parseInt(.text().trim().replace(/,/g, ''), 10)
      })
    }
  })
  
  return {
    totalStocks: stocks.length,
    stocks: stocks.slice(0, 100), // Limit to 100 for performance
    scrapedAt: new Date().toISOString()
  }
}

async function scrapeLiveMarket() {
  // Implement live market scraping
  return { message: 'Live market data endpoint' }
}

async function scrapeIndices() {
  const html = await fetchWithRetry('https://sharesansar.com/')
  const $ = cheerio.load(html)
  
  const indices: any[] = []
  
  .indices-widget .index-item.each((i, elem) => {
    indices.push({
      name: .find('.index-name').text().trim(),
      value: parseFloat(.find('.index-value').text().trim().replace(/,/g, '')),
      change: parseFloat(.find('.index-change').text().trim().replace(/,/g, '')),
      changePercent: parseFloat(.find('.index-change-percent').text().trim().replace('%', ''))
    })
  })
  
  return indices
}

async function scrapeNews() {
  const html = await fetchWithRetry('https://sharesansar.com/news')
  const $ = cheerio.load(html)
  
  const news: any[] = []
  
  .news-item.each((i, elem) => {
    news.push({
      title: .find('.news-title').text().trim(),
      summary: .find('.news-summary').text().trim(),
      date: .find('.news-date').text().trim(),
      link: .find('a').attr('href') || '#',
      sentiment: 'neutral' // Default sentiment
    })
  })
  
  return news.slice(0, 10) // Return latest 10 news
}
