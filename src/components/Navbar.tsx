"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Navbar() {
  const pathname = usePathname();

  const navItems = [
    { name: "Home", href: "/", color: "from-indigo-600 to-purple-700" },
    { name: "Clothes", href: "/clothes", color: "from-pink-600 to-rose-700" },
    { name: "Shoes", href: "/shoes", color: "from-blue-600 to-cyan-700" },
    { name: "Jewellery", href: "/jewellery", color: "from-amber-500 to-yellow-700" },
    { name: "Food Court", href: "/food-court", color: "from-red-600 to-orange-700" },
    { name: "About", href: "/about", color: "from-green-600 to-emerald-700" },
    { name: "Location", href: "/location", color: "from-red-600 to-rose-800" },
    { name: "Contact", href: "/contact", color: "from-amber-600 to-amber-700" },
  ];

  return (
    <nav className="bg-black/80 backdrop-blur-md border-b border-gray-800 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex-shrink-0">
            <Link href="/" className="text-2xl md:text-3xl font-bold tracking-tight">
              <span className="text-purple-400">Superb</span> Mall
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-1.5 lg:space-x-2">
            {navItems.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  className={`
                    px-3 lg:px-4 py-2 rounded-lg font-medium text-white transition-all duration-300 text-sm lg:text-base
                    bg-gradient-to-r ${item.color}
                    ${isActive 
                      ? "shadow-lg shadow-purple-500/30 scale-105" 
                      : "hover:shadow-[0_0_15px_rgba(168,85,247,0.4)] hover:-translate-y-0.5"}
                  `}
                >
                  {item.name}
                </Link>
              );
            })}
          </div>

          {/* Mobile Menu Button (you can expand this later) */}
          <div className="md:hidden">
            <button className="text-gray-300 hover:text-white focus:outline-none">
              <span className="sr-only">Open menu</span>
              <svg
                className="h-8 w-8"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* You can add mobile menu dropdown here later */}
    </nav>
  );
}