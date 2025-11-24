import { Play } from "lucide-react";
import Image from "next/image";

interface GameRecap {
  awayTeam: string;
  awayLogo: string;
  homeTeam: string;
  homeLogo: string;
  score: string;
  duration: string;
  image: string;
}

const gameRecaps: GameRecap[] = [
  {
    awayTeam: "76ers",
    awayLogo: "https://ext.same-assets.com/313537265/3160045755.svg",
    homeTeam: "Cavaliers",
    homeLogo: "https://ext.same-assets.com/313537265/3242196668.svg",
    score: "122-95",
    duration: "02:24",
    image: "https://ext.same-assets.com/313537265/1907045548.jpeg",
  },
  {
    awayTeam: "Lakers",
    awayLogo: "https://ext.same-assets.com/313537265/2624740874.svg",
    homeTeam: "Jazz",
    homeLogo: "https://ext.same-assets.com/313537265/2377056545.svg",
    score: "108-106",
    duration: "02:25",
    image: "https://ext.same-assets.com/313537265/2843304344.jpeg",
  },
  {
    awayTeam: "Suns",
    awayLogo: "https://ext.same-assets.com/313537265/4266482549.svg",
    homeTeam: "Spurs",
    homeLogo: "https://ext.same-assets.com/313537265/64781137.svg",
    score: "117-102",
    duration: "02:15",
    image: "https://ext.same-assets.com/313537265/1610024910.jpeg",
  },
];

export function GameRecaps() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {gameRecaps.map((recap, index) => (
        <a
          key={index}
          href="#"
          className="group relative overflow-hidden rounded-lg bg-[#1a1a1d] hover:bg-[#222225] transition-colors"
        >
          <div className="relative h-48 overflow-hidden">
            <img
              src={recap.image}
              alt={`${recap.awayTeam} vs ${recap.homeTeam}`}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            />

            {/* Team Matchup Overlay */}
            <div className="absolute top-0 left-0 right-0 bg-gradient-to-b from-black/80 to-transparent p-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Image
                    src={recap.awayLogo}
                    alt={recap.awayTeam}
                    width={24}
                    height={24}
                    className="w-6 h-6"
                  />
                  <span className="text-white text-xs font-bold">VS</span>
                  <Image
                    src={recap.homeLogo}
                    alt={recap.homeTeam}
                    width={24}
                    height={24}
                    className="w-6 h-6"
                  />
                </div>
              </div>
            </div>

            {/* Full Game Recap Badge */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center">
              <div className="bg-black/60 backdrop-blur-sm px-4 py-2 rounded">
                <span className="text-white text-lg font-black">
                  FULL GAME
                </span>
                <br />
                <span className="text-white text-lg font-black">RECAP</span>
              </div>
            </div>

            {/* Play Button */}
            <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
              <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center">
                <Play className="w-8 h-8 text-white fill-white ml-1" />
              </div>
            </div>

            {/* Duration */}
            <span className="absolute bottom-3 right-3 bg-black/80 text-white px-2 py-1 text-xs font-bold rounded">
              {recap.duration}
            </span>
          </div>

          <div className="p-4">
            <h3 className="text-white text-base font-bold">
              Game Recap: {recap.awayTeam} {recap.score.split("-")[0]},{" "}
              {recap.homeTeam} {recap.score.split("-")[1]}
            </h3>
          </div>
        </a>
      ))}
    </div>
  );
}
