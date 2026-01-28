import DashboardGrid from '@/components/dashboard-grid'
import LiveIndices from '@/components/live-indices'
import TopMovers from '@/components/top-movers'
import AiRecommendations from '@/components/ai-recommendations'
import MarketOverview from '@/components/market-overview'

export default function Home() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col lg:flex-row gap-6">
        <div className="lg:w-2/3">
          <MarketOverview />
        </div>
        <div className="lg:w-1/3">
          <LiveIndices />
        </div>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <TopMovers type="gainers" />
        <TopMovers type="losers" />
      </div>
      
      <AiRecommendations />
      
      <DashboardGrid />
    </div>
  )
}
