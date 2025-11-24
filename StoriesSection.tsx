import Image from "next/image";

interface Story {
  title: string;
  image: string;
  isNew: boolean;
}

const stories: Story[] = [
  {
    title: "Peacock's Monday Doubleheader",
    image: "https://ext.same-assets.com/313537265/325648899.jpeg",
    isNew: true,
  },
  {
    title: "Power Rankings: Pistons in Top 4; Suns, Raptors Rise",
    image: "https://ext.same-assets.com/313537265/2038855444.jpeg",
    isNew: true,
  },
  {
    title: "Starting 5: November 24",
    image: "https://ext.same-assets.com/313537265/156605046.jpeg",
    isNew: true,
  },
  {
    title: "Monday's Matchups",
    image: "https://ext.same-assets.com/313537265/3831751503.jpeg",
    isNew: true,
  },
];

export function StoriesSection() {
  return (
    <section className="py-12 px-4 max-w-7xl mx-auto">
      <h2 className="text-white text-3xl font-black mb-6 uppercase">
        Stories
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stories.map((story, index) => (
          <a
            key={index}
            href="#"
            className="group relative overflow-hidden rounded-lg bg-[#1a1a1d] hover:bg-[#222225] transition-colors"
          >
            <div className="relative h-64 overflow-hidden">
              {story.isNew && (
                <span className="absolute top-3 left-3 bg-[#FDB927] text-black px-2 py-1 text-xs font-bold rounded z-10">
                  NEW
                </span>
              )}
              <img
                src={story.image}
                alt={story.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
            </div>
            <div className="p-4">
              <h3 className="text-white text-lg font-bold group-hover:text-gray-300 transition-colors">
                {story.title}
              </h3>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}
