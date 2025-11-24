import { Play } from "lucide-react";
import Image from "next/image";

export function HeroSection() {
  return (
    <div className="relative">
      {/* League Pass Banner */}
      <div className="bg-[#0046AD] p-4 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <span className="text-white font-bold text-xl">
            STREAM LIKE YOU'RE COURTSIDE
          </span>
          <img
            src="https://ext.same-assets.com/313537265/853846275.png"
            alt="League Pass"
            className="h-10 w-auto"
          />
        </div>
        <button className="bg-white text-black px-6 py-2 rounded font-bold text-sm hover:bg-gray-100 transition-colors">
          SIGN UP NOW
        </button>
      </div>

      {/* Main Hero */}
      <div className="relative w-full h-[500px] bg-black">
        <img
          src="https://ext.same-assets.com/313537265/650543622.jpeg"
          alt="Sunday's Top 10 Plays"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

        {/* Play Button */}
        <button className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-20 h-20 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white/30 transition-all group">
          <Play className="w-8 h-8 text-white fill-white ml-1" />
        </button>

        {/* Content */}
        <div className="absolute bottom-0 left-0 right-0 p-8 max-w-3xl">
          <h1 className="text-white text-5xl font-black mb-4 uppercase tracking-tight">
            Sunday's Top 10 Plays: Dončić's Dazzling Dime
          </h1>
          <p className="text-white text-lg mb-6">
            Sunday night's 8-game slate features slick dimes and powerful slams
            from some of the league's biggest names.
          </p>
          <button className="bg-transparent border-2 border-white text-white px-8 py-3 rounded font-bold text-sm hover:bg-white hover:text-black transition-colors">
            WATCH
          </button>
        </div>
      </div>
    </div>
  );
}
