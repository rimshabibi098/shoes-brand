// src/app/page.tsx
import Image from "next/image";

export default function SuperbMall() {
  return (
    <div className="bg-gray-950 text-gray-100 min-h-screen">
      {/* Navbar */}
      <nav className="bg-black/80 backdrop-blur-md border-b border-gray-800 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="text-2xl font-bold tracking-tight">
              <span className="text-purple-400">Superb</span> Mall
            </div>

            <div className="hidden sm:flex space-x-1.5 md:space-x-2">
              {["Home", "Clothes", "Shoes", "Jewellery", "Food Court", "About", "Location", "Contact"].map((item) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase().replace(" ", "-")}`}
                  className={`
                    px-3 sm:px-4 py-2 rounded-lg font-medium text-white transition-all duration-300 text-sm sm:text-base
                    bg-gradient-to-r from-indigo-600 to-purple-700
                    hover:from-indigo-500 hover:to-purple-600
                    hover:shadow-[0_0_15px_rgba(168,85,247,0.5)]
                    hover:-translate-y-0.5
                  `}
                >
                  {item}
                </a>
              ))}
            </div>
          </div>
        </div>
      </nav>

      {/* Hero / Home */}
      <section id="home" className="relative h-[80vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?q=80&w=2070"
            alt="Mall interior"
            fill
            className="object-cover brightness-50"
            priority
          />
        </div>
        <div className="relative z-10 text-center px-4">
          <h1 className="text-5xl sm:text-6xl md:text-7xl font-black mb-6 tracking-tight">
            Welcome to <span className="text-purple-400">Superb Mall</span>
          </h1>
          <p className="text-lg sm:text-xl md:text-2xl text-gray-300 mb-10 max-w-3xl mx-auto">
            Premium fashion • Shoes • Jewellery • Delicious food court & more
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a
              href="#clothes"
              className="px-7 py-3.5 bg-purple-600 hover:bg-purple-700 rounded-lg font-bold transition-all hover:shadow-[0_0_25px_rgba(168,85,247,0.6)]"
            >
              Shop Now
            </a>
            <a
              href="#food-court"
              className="px-7 py-3.5 bg-transparent border-2 border-purple-500 hover:bg-purple-900/30 rounded-lg font-bold transition-all"
            >
              Food Court
            </a>
          </div>
        </div>
      </section>

      {/* Quick Navigation Buttons */}
      <div className="max-w-7xl mx-auto px-4 py-10">
        <div className="flex flex-wrap justify-center gap-3 sm:gap-4 mb-16">
          {[
            { name: "Clothes", href: "#clothes", color: "from-pink-600 to-rose-700" },
            { name: "Shoes", href: "#shoes", color: "from-blue-600 to-cyan-700" },
            { name: "Jewellery", href: "#jewellery", color: "from-amber-500 to-yellow-700" },
            { name: "Food Court", href: "#food-court", color: "from-red-600 to-orange-700" },
            { name: "About", href: "#about", color: "from-green-600 to-emerald-700" },
            { name: "Location", href: "#location", color: "from-red-600 to-rose-800" },
          ].map((btn) => (
            <a
              key={btn.name}
              href={btn.href}
              className={`
                px-6 py-3 rounded-xl font-medium text-white text-sm sm:text-base
                bg-gradient-to-r ${btn.color}
                shadow-lg hover:shadow-2xl transition-all duration-300
                hover:-translate-y-1 hover:scale-105
              `}
            >
              {btn.name}
            </a>
          ))}
        </div>

        {/* Clothes */}
        <section id="clothes" className="mb-20 scroll-mt-20">
          <h2 className="text-4xl font-bold text-center mb-10">
            <span className="text-pink-400">Clothes</span> Collection
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { name: "Casual T-Shirt", src: "/cau.jpg" },
              { name: "Formal Shirt", src: "/t.jpg" },
              { name: "Summer Dress", src: "/suim.jpg" },
              { name: "Denim Jeans", src: "/jeen.jpg" },
              { name: "Kurta Shalwar", src: "/kurta.jpg" },
              { name: "Leather Jacket", src: "/jack.jpg" },
            ].map((item, i) => (
              <div
                key={i}
                className="bg-gray-900 rounded-xl overflow-hidden border border-gray-800 hover:border-pink-600 transition-all group"
              >
                <div className="relative h-64">
                  <Image
                    src={item.src}
                    alt={item.name}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  />
                </div>
                <div className="p-5">
                  <h3 className="font-semibold text-lg mb-1">{item.name}</h3>
                  <p className="text-pink-400 font-medium">From ₨ 2,499</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Shoes */}
        <section id="shoes" className="mb-20 scroll-mt-20">
          <h2 className="text-4xl font-bold text-center mb-10">
            <span className="text-cyan-400">Shoes</span> & Footwear
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { name: "Sneakers", src: "/sneek.jpg" },
              { name: "Formal Shoes", src: "/shoe.jpg" },
              { name: "Sports Shoes", src: "/spr.jpg" },
              { name: "Sandals", src: "/sand.jpg" },
              { name: "Heels", src: "/heels.jpg" },
              { name: "Boots", src: "/boot.jpg" },
            ].map((item, i) => (
              <div
                key={i}
                className="bg-gray-900 rounded-xl overflow-hidden border border-gray-800 hover:border-cyan-600 transition-all group"
              >
                <div className="relative h-64">
                  <Image
                    src={item.src}
                    alt={item.name}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  />
                </div>
                <div className="p-5">
                  <h3 className="font-semibold text-lg mb-1">{item.name}</h3>
                  <p className="text-cyan-400 font-medium">From ₨ 4,999</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Jewellery */}
        <section id="jewellery" className="mb-20 scroll-mt-20">
          <h2 className="text-4xl font-bold text-center mb-10">
            <span className="text-yellow-400">Jewellery</span> & Accessories
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { name: "Gold Necklace", src: "/gold.jpg" },
              { name: "Diamond Ring", src: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=800" },
              { name: "Silver Earrings", src: "/ring.jpg" },
              { name: "Bridal Set", src: "/set.jpg" },
              { name: "Bangles", src: "/ban.jpg" },
              { name: "Pendant", src: "/pen.jpg" },
            ].map((item, i) => (
              <div
                key={i}
                className="bg-gray-900 rounded-xl overflow-hidden border border-gray-800 hover:border-yellow-600 transition-all group"
              >
                <div className="relative h-64">
                  <Image
                    src={item.src}
                    alt={item.name}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  />
                </div>
                <div className="p-5">
                  <h3 className="font-semibold text-lg mb-1">{item.name}</h3>
                  <p className="text-yellow-400 font-medium">From ₨ 8,999</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Food Court */}
        <section id="food-court" className="mb-20 scroll-mt-20">
          <h2 className="text-4xl font-bold text-center mb-10">
            <span className="text-orange-400">Food Court</span>
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { name: "Pizza", src: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=800" },
              { name: "Biryani", src: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=800" },
              { name: "Burger", src: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=800" },
              { name: "Ice Cream", src: "/ice.jpg" },
              { name: "Chinese", src: "/chienese.jpg" },
              { name: "Shawarma", src: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=800" },
            ].map((item, i) => (
              <div
                key={i}
                className="bg-gray-900 rounded-xl overflow-hidden border border-gray-800 hover:border-orange-600 transition-all group"
              >
                <div className="relative h-64">
                  <Image
                    src={item.src}
                    alt={item.name}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  />
                </div>
                <div className="p-5">
                  <h3 className="font-semibold text-lg mb-1">{item.name}</h3>
                  <p className="text-orange-400 font-medium">Starting from ₨ 399</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* About */}
        <section id="about" className="mb-20 scroll-mt-20">
          <h2 className="text-4xl font-bold text-center mb-10">
            About <span className="text-green-400">Superb Mall</span>
          </h2>
          <div className="max-w-4xl mx-auto text-lg text-gray-300 leading-relaxed text-center">
            <p className="mb-6">
              Superb Mall brings together the best of fashion, footwear, jewellery, dining, and entertainment in one premium destination in Lahore.
            </p>
            <p>
              From trendy clothes & shoes to elegant jewellery and delicious food — we have something for everyone.
            </p>
          </div>
        </section>

        {/* Location */}
        <section id="location" className="mb-20 scroll-mt-20">
          <h2 className="text-4xl font-bold text-center mb-10">
            Our <span className="text-red-400">Location</span>
          </h2>
          <div className="max-w-4xl mx-auto text-center text-xl">
            <p className="mb-6">
              <strong>Superb Mall</strong><br />
              Main Boulevard, Gulberg III<br />
              Lahore, Punjab, Pakistan
            </p>
            <p className="text-gray-400 mb-8">
              Open Daily: 10:00 AM – 11:00 PM
            </p>
            <div className="relative h-80 md:h-96 rounded-xl overflow-hidden border border-gray-700 shadow-2xl">
              <Image
                src="https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=1200"
                alt="Mall building exterior"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="pb-16 scroll-mt-20">
          <h2 className="text-4xl font-bold text-center mb-10">
            Get in <span className="text-amber-400">Touch</span>
          </h2>
          <div className="max-w-xl mx-auto bg-gray-900 p-10 rounded-2xl border border-gray-800 text-center text-lg">
            <p className="mb-4"><strong>Phone:</strong> +92 42 111 786 000</p>
            <p className="mb-4"><strong>Email:</strong> info@superbmall.pk</p>
            <p><strong>Address:</strong> Main Boulevard, Gulberg III, Lahore</p>
          </div>
        </section>
      </div>

      {/* Footer */}
      <footer className="bg-black border-t border-gray-800 py-8 text-center text-gray-500">
        <p>© {new Date().getFullYear()} Superb Mall. All rights reserved.</p>
      </footer>
    </div>
  );
}