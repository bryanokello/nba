import { Menu, Search } from "lucide-react";
import Image from "next/image";

export function Header() {
  const navItems = [
    "Schedule",
    "NBA Cup",
    "Watch",
    "News",
    "Stats",
    "Standings",
    "Teams",
    "Players",
    "NBA Play",
    "Fantasy",
  ];

  return (
    <header className="sticky top-0 z-50 bg-[#161418] border-b border-gray-800">
      <div className="flex items-center justify-between px-4 h-16">
        {/* Left Section */}
        <div className="flex items-center gap-6">
          <button
            className="text-white hover:text-gray-300"
            aria-label="Menu"
          >
            <Menu className="w-6 h-6" />
          </button>

          <Image
            src="https://ext.same-assets.com/313537265/4207429450.svg"
            alt="NBA Logo"
            width={60}
            height={40}
            className="h-10 w-auto"
          />

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-6">
            {navItems.map((item) => (
              <a
                key={item}
                href="#"
                className="text-white text-sm font-medium hover:text-gray-300 transition-colors whitespace-nowrap"
              >
                {item}
              </a>
            ))}
          </nav>
        </div>

        {/* Right Section */}
        <div className="flex items-center gap-4">
          <button className="hidden md:inline-flex bg-[#FDB927] text-black px-4 py-2 rounded font-bold text-sm hover:bg-[#FDB927]/90 transition-colors">
            League Pass
          </button>
          <a
            href="#"
            className="text-white text-sm font-medium hover:text-gray-300"
          >
            Sign In
          </a>
        </div>
      </div>
    </header>
  );
}
