interface Headline {
  title: string;
}

const headlines: Headline[] = [
  { title: "Power Rankings: Pistons in Top 4; Suns, Raptors rise" },
  { title: "Starting 5: Big week in Emirates NBA Cup play awaits" },
  { title: "Suns surprise with solid start to open season" },
  { title: "Report: Herro set to make debut tonight vs. Mavs" },
  { title: "Durant (personal reasons) to miss game vs. Suns" },
  { title: "Aaron Gordon (hamstring) out indefinitely" },
  { title: "Wings win WNBA Draft Lottery; Lynx 2nd, Storm 3rd" },
];

export function HeadlinesSidebar() {
  return (
    <aside className="bg-[#1a1a1d] rounded-lg p-6">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-white text-xl font-black uppercase">Headlines</h2>
        <a href="#" className="text-[#0046AD] text-sm font-bold hover:underline">
          See more
        </a>
      </div>

      <ul className="space-y-4">
        {headlines.map((headline, index) => (
          <li key={index}>
            <a
              href="#"
              className="text-white text-sm hover:text-gray-300 transition-colors line-clamp-2"
            >
              {headline.title}
            </a>
          </li>
        ))}
      </ul>

      {/* NBA League Pass Promo */}
      <div className="mt-8 bg-black rounded-lg overflow-hidden">
        <div className="relative h-48 bg-gradient-to-br from-purple-900 to-blue-900 flex items-center justify-center">
          <div className="text-center p-4">
            <h3 className="text-white text-2xl font-black mb-2">
              NBA LEAGUE PASS
            </h3>
            <p className="text-white text-sm mb-4">
              STREAM EVERY EMIRATES NBA CUP GAME
            </p>
            <p className="text-white/80 text-xs mb-4">
              Don't miss a second of the Emirates NBA Cup. Get League Pass
              Premium today to stream games live or download for later.
            </p>
            <button className="bg-white text-black px-6 py-2 rounded font-bold text-sm hover:bg-gray-100 transition-colors">
              SIGN UP NOW
            </button>
          </div>
        </div>
      </div>
    </aside>
  );
}
