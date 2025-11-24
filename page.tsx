import { Header } from "@/components/Header";
import { GameSchedule } from "@/components/GameSchedule";
import { HeroSection } from "@/components/HeroSection";
import { HeadlinesSidebar } from "@/components/HeadlinesSidebar";
import { StoriesSection } from "@/components/StoriesSection";
import { TrendingSection } from "@/components/TrendingSection";
import { GameRecaps } from "@/components/GameRecaps";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#161418]">
      <Header />
      <GameSchedule />

      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            <HeroSection />

            {/* Content Navigation Tabs */}
            <div className="flex gap-4 border-b border-gray-800 mt-8 mb-8 overflow-x-auto scrollbar-hide">
              {["Power Rankings", "Top Plays", "Starting 5", "Feature", "Emirates NBA Cup"].map(
                (tab) => (
                  <button
                    key={tab}
                    className="text-white text-sm font-bold py-4 px-2 border-b-2 border-transparent hover:border-white whitespace-nowrap transition-colors"
                  >
                    {tab}
                  </button>
                )
              )}
            </div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <HeadlinesSidebar />
          </div>
        </div>
      </div>

      <StoriesSection />
      <TrendingSection />

      {/* Game Recaps Section */}
      <section className="py-12 px-4 max-w-7xl mx-auto">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-white text-3xl font-black uppercase">
            2025-26 Game Recaps
          </h2>
          <a href="#" className="text-[#0046AD] text-sm font-bold hover:underline">
            See More
          </a>
        </div>
        <GameRecaps />
      </section>

      {/* Around the NBA Section */}
      <section className="py-12 px-4 max-w-7xl mx-auto bg-white/5 rounded-lg">
        <h2 className="text-white text-3xl font-black mb-6 uppercase">
          Around the NBA
        </h2>
        <div className="space-y-6">
          {[
            {
              title: "Power Rankings: Pistons in Top 4; Suns, Raptors Rise",
              description:
                "Toronto, Phoenix and Detroit are surging and making moves up in (or into) this week's Top 10.",
              time: "3 hours ago",
              image: "https://ext.same-assets.com/313537265/1415182089.jpeg",
            },
            {
              title: "Suns Surprise with Solid Start to Open Season",
              description:
                "A revamped roster, new coach and an 11-6 start have Phoenix looking sharper than expected this season.",
              time: "1 hour ago",
              image: "https://ext.same-assets.com/313537265/156605046.jpeg",
            },
          ].map((article, index) => (
            <a
              key={index}
              href="#"
              className="flex gap-4 p-4 bg-[#1a1a1d] rounded-lg hover:bg-[#222225] transition-colors group"
            >
              <div className="relative w-48 h-32 flex-shrink-0 rounded overflow-hidden">
                <img
                  src={article.image}
                  alt={article.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="flex-1">
                <h3 className="text-white text-lg font-bold mb-2 group-hover:text-gray-300 transition-colors">
                  {article.title}
                </h3>
                <p className="text-gray-400 text-sm mb-2">
                  {article.description}
                </p>
                <span className="text-gray-500 text-xs">{article.time}</span>
              </div>
            </a>
          ))}
        </div>
      </section>

      <Footer />
    </div>
  );
}
