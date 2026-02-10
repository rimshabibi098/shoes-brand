import Image from "next/image";
import Link from "next/link";

export default function AboutPage() {
  return (
    <div className="bg-gray-950 text-gray-100 min-h-screen">
      {/* Navbar - same as home page */}
      <nav className="bg-black/80 backdrop-blur-md border-b border-gray-800 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="text-2xl font-bold tracking-tight">
              <span className="text-purple-400">Superb</span> Mall
            </div>

            <div className="hidden sm:flex space-x-1.5 md:space-x-2">
              {["Home", "Clothes", "Shoes", "Jewellery", "Food Court", "About", "Location", "Contact"].map((item) => (
                <Link
                  key={item}
                  href={item === "Home" ? "/" : `/${item.toLowerCase().replace(" ", "-")}`}
                  className={`
                    px-3 sm:px-4 py-2 rounded-lg font-medium text-white transition-all duration-300 text-sm sm:text-base
                    ${item === "About"
                      ? "bg-gradient-to-r from-green-600 to-emerald-700 shadow-lg"
                      : "bg-gradient-to-r from-indigo-600 to-purple-700 hover:from-indigo-500 hover:to-purple-600 hover:shadow-[0_0_15px_rgba(168,85,247,0.5)]"}
                    hover:-translate-y-0.5
                  `}
                >
                  {item}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        {/* Hero Section */}
        <div className="text-center mb-16 md:mb-20">
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-6">
            About <span className="text-green-400">Superb Mall</span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-300 max-w-4xl mx-auto leading-relaxed">
            Your premier destination for fashion, lifestyle, dining, and unforgettable experiences in the heart of Lahore.
          </p>
        </div>

        {/* Mall Image / Visual */}
        <div className="relative rounded-2xl overflow-hidden border border-gray-800 shadow-2xl mb-16 md:mb-20 max-w-5xl mx-auto h-64 sm:h-80 md:h-[500px]">
          <Image
            src="https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=1200"
            alt="Superb Mall building"
            fill
            className="object-cover"
            priority
          />
        </div>

        {/* Introduction */}
        <section className="mb-16 md:mb-20">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-8 md:mb-10">
            Who We Are
          </h2>
          <div className="prose prose-invert prose-lg max-w-4xl mx-auto text-gray-300 leading-relaxed">
            <p className="mb-6">
              Superb Mall is more than just a shopping destination — it's a lifestyle experience. Located in the vibrant area of Gulberg III, Lahore, we bring together the finest international and local brands under one roof.
            </p>
            <p className="mb-6">
              Since our opening, we have been committed to offering premium fashion, elegant jewellery, quality footwear, delicious dining options, and world-class entertainment — all designed to create memorable moments for every visitor.
            </p>
            <p>
              With over dozens of renowned brands, a modern food court, comfortable seating areas, and excellent customer service, Superb Mall has quickly become one of the most loved shopping and leisure destinations in Punjab.
            </p>
          </div>
        </section>

        {/* Our Values / Highlights */}
        <section className="mb-16 md:mb-20">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-10 md:mb-12">
            What Makes Us <span className="text-purple-400">Special</span>
          </h2>

          <div className="grid md:grid-cols-3 gap-6 md:gap-8">
            {[
              {
                title: "Premium Brands",
                description: "Curated collection of top national and international fashion, footwear & jewellery brands",
              },
              {
                title: "World-class Food Court",
                description: "Diverse dining options — from desi favorites to international fast food and desserts",
              },
              {
                title: "Comfort & Convenience",
                description: "Spacious layout, valet parking, kids play area, prayer room, and easy accessibility",
              },
            ].map((item, index) => (
              <div
                key={index}
                className="bg-gray-900 p-8 rounded-2xl border border-gray-800 hover:border-purple-600 transition-all hover:shadow-[0_0_25px_rgba(168,85,247,0.15)]"
              >
                <h3 className="text-2xl font-bold text-purple-300 mb-4">{item.title}</h3>
                <p className="text-gray-300 text-lg">{item.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Quick Links */}
        <div className="flex flex-wrap justify-center gap-4 md:gap-6 mb-16">
          <Link
            href="/"
            className="px-8 py-4 bg-purple-600 hover:bg-purple-700 rounded-xl font-bold transition-all hover:shadow-lg"
          >
            Back to Home
          </Link>
          <Link
            href="#location"
            className="px-8 py-4 bg-transparent border-2 border-purple-500 hover:bg-purple-900/30 rounded-xl font-bold transition-all"
          >
            Find Our Location
          </Link>
          <Link
            href="/contact"
            className="px-8 py-4 bg-green-700 hover:bg-green-600 rounded-xl font-bold transition-all hover:shadow-lg"
          >
            Contact Us
          </Link>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-black border-t border-gray-800 py-8 text-center text-gray-500">
        <p>© {new Date().getFullYear()} Superb Mall. All rights reserved.</p>
      </footer>
    </div>
  );
}