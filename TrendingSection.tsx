import { Play } from "lucide-react";
import Image from "next/image";

interface TrendingVideo {
  title: string;
  image: string;
  duration: string;
}

const trendingVideos: TrendingVideo[] = [
  {
    title: "Power Rankings: Pistons in Top 4; Suns, Raptors Rise",
    image: "https://ext.same-assets.com/313537265/1415182089.jpeg",
    duration: "02:36",
  },
  {
    title: "Top 10 Plays - November 23, 2025",
    image: "https://ext.same-assets.com/313537265/3015899773.jpeg",
    duration: "02:36",
  },
  {
    title: "Player of the Night - Donovan Mitchell",
    image: "https://ext.same-assets.com/313537265/3831751503.jpeg",
    duration: "01:31",
  },
];

export function TrendingSection() {
  return (
    <section className="py-12 px-4 max-w-7xl mx-auto">
      <h2 className="text-white text-3xl font-black mb-6 uppercase">
        Trending Now
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {trendingVideos.map((video, index) => (
          <a
            key={index}
            href="#"
            className="group relative overflow-hidden rounded-lg bg-[#1a1a1d] hover:bg-[#222225] transition-colors"
          >
            <div className="relative h-48 overflow-hidden">
              <img
                src={video.image}
                alt={video.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />

              {/* Play Icon Overlay */}
              <div className="absolute inset-0 flex items-center justify-center bg-black/20 group-hover:bg-black/40 transition-colors">
                <div className="w-12 h-12 bg-white/80 rounded-full flex items-center justify-center">
                  <Play className="w-5 h-5 text-black fill-black ml-0.5" />
                </div>
              </div>

              {/* Duration Badge */}
              <span className="absolute bottom-3 right-3 bg-black/80 text-white px-2 py-1 text-xs font-bold rounded">
                {video.duration}
              </span>
            </div>
            <div className="p-4">
              <h3 className="text-white text-base font-bold line-clamp-2 group-hover:text-gray-300 transition-colors">
                {video.title}
              </h3>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}
