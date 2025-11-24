import Image from "next/image";

interface Game {
  time: string;
  awayTeam: string;
  awayLogo: string;
  awayScore: string;
  homeTeam: string;
  homeLogo: string;
  homeScore: string;
}

const games: Game[] = [
  {
    time: "12:00 AM UTC",
    awayTeam: "Pistons",
    awayLogo: "https://ext.same-assets.com/313537265/3788869858.svg",
    awayScore: "14-2",
    homeTeam: "Pacers",
    homeLogo: "https://ext.same-assets.com/313537265/3400292651.svg",
    homeScore: "2-14",
  },
  {
    time: "12:00 AM UTC",
    awayTeam: "Cavaliers",
    awayLogo: "https://ext.same-assets.com/313537265/3242196668.svg",
    awayScore: "12-6",
    homeTeam: "Raptors",
    homeLogo: "https://ext.same-assets.com/313537265/1975648713.svg",
    homeScore: "12-5",
  },
  {
    time: "12:30 AM UTC",
    awayTeam: "Knicks",
    awayLogo: "https://ext.same-assets.com/313537265/786651126.svg",
    awayScore: "9-6",
    homeTeam: "Nets",
    homeLogo: "https://ext.same-assets.com/313537265/3547634686.svg",
    homeScore: "3-13",
  },
  {
    time: "12:30 AM UTC",
    awayTeam: "Mavericks",
    awayLogo: "https://ext.same-assets.com/313537265/1235308767.svg",
    awayScore: "5-13",
    homeTeam: "Heat",
    homeLogo: "https://ext.same-assets.com/313537265/2348795087.svg",
    homeScore: "11-6",
  },
  {
    time: "1:00 AM UTC",
    awayTeam: "Nuggets",
    awayLogo: "https://ext.same-assets.com/313537265/1197394499.svg",
    awayScore: "12-4",
    homeTeam: "Grizzlies",
    homeLogo: "https://ext.same-assets.com/313537265/2884649532.svg",
    homeScore: "6-11",
  },
];

export function GameSchedule() {
  return (
    <div className="bg-black border-b border-gray-800">
      <div className="overflow-x-auto scrollbar-hide">
        <div className="flex gap-6 px-4 py-3 min-w-max">
          <div className="flex items-center gap-2">
            <span className="text-white text-xs font-semibold">MON</span>
            <span className="text-gray-400 text-xs">NOV 24</span>
          </div>

          {games.map((game, index) => (
            <div key={index} className="flex flex-col gap-2 min-w-[200px]">
              <div className="text-white text-xs">{game.time}</div>
              <div className="flex items-center justify-between bg-[#1a1a1d] rounded p-2">
                <div className="flex items-center gap-2 flex-1">
                  <Image
                    src={game.awayLogo}
                    alt={game.awayTeam}
                    width={24}
                    height={24}
                    className="w-6 h-6"
                  />
                  <span className="text-white text-xs font-medium">
                    {game.awayTeam}
                  </span>
                </div>
                <span className="text-white text-xs">{game.awayScore}</span>
              </div>
              <div className="flex items-center justify-between bg-[#1a1a1d] rounded p-2">
                <div className="flex items-center gap-2 flex-1">
                  <Image
                    src={game.homeLogo}
                    alt={game.homeTeam}
                    width={24}
                    height={24}
                    className="w-6 h-6"
                  />
                  <span className="text-white text-xs font-medium">
                    {game.homeTeam}
                  </span>
                </div>
                <span className="text-white text-xs">{game.homeScore}</span>
              </div>
              <div className="flex items-center gap-1 text-xs text-yellow-500">
                <svg
                  className="w-3 h-3"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <circle cx="12" cy="12" r="10" />
                </svg>
                <span>League Pass</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
