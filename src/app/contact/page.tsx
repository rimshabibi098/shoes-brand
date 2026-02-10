import Image from "next/image";
import Link from "next/link";

export default function ContactPage() {
  return (
    <div className="bg-gray-950 text-gray-100 min-h-screen">
      {/* Navbar - same style as other pages */}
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
                    ${item === "Contact"
                      ? "bg-gradient-to-r from-amber-600 to-amber-700 shadow-lg"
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
        {/* Hero / Title */}
        <div className="text-center mb-16 md:mb-20">
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-6">
            Get in <span className="text-amber-400">Touch</span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-300 max-w-3xl mx-auto">
            We’d love to hear from you! Whether you have questions, feedback, or just want to say hello.
          </p>
        </div>

        {/* Contact Info + Map Section */}
        <div className="grid lg:grid-cols-2 gap-10 md:gap-16 items-start">
          {/* Left - Contact Details */}
          <div className="space-y-10 md:space-y-12">
            <div className="bg-gray-900 p-8 md:p-10 rounded-2xl border border-gray-800">
              <h2 className="text-2xl md:text-3xl font-bold mb-8 text-amber-300">
                Contact Information
              </h2>

              <div className="space-y-6 text-lg">
                <div className="flex items-start gap-4">
                  <div className="text-amber-400 text-2xl mt-1">📞</div>
                  <div>
                    <p className="font-semibold">Phone</p>
                    <p className="text-gray-300">+92 42 111 786 000</p>
                    <p className="text-gray-400 text-sm mt-1">Available 10:00 AM – 11:00 PM</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="text-amber-400 text-2xl mt-1">✉️</div>
                  <div>
                    <p className="font-semibold">Email</p>
                    <p className="text-gray-300">info@superbmall.pk</p>
                    <p className="text-gray-400 text-sm mt-1">We usually reply within 24 hours</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="text-amber-400 text-2xl mt-1">📍</div>
                  <div>
                    <p className="font-semibold">Address</p>
                    <p className="text-gray-300">
                      Superb Mall<br />
                      Main Boulevard, Gulberg III<br />
                      Lahore, Punjab, Pakistan
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Links */}
            <div className="flex flex-wrap gap-4">
              <Link
                href="/"
                className="px-7 py-3.5 bg-purple-600 hover:bg-purple-700 rounded-xl font-medium transition-all"
              >
                Back to Home
              </Link>
              <Link
                href="/location"
                className="px-7 py-3.5 bg-gray-800 hover:bg-gray-700 rounded-xl font-medium transition-all border border-gray-700"
              >
                View on Map
              </Link>
            </div>
          </div>

          {/* Right - Mall Image / Location Visual */}
          <div className="space-y-8">
            <div className="relative rounded-2xl overflow-hidden border border-gray-800 shadow-2xl h-64 sm:h-80 md:h-[480px]">
              <Image
                src="https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=1200"
                alt="Superb Mall entrance"
                fill
                className="object-cover"
              />
            </div>

            <div className="bg-gray-900 p-8 rounded-2xl border border-gray-800 text-center">
              <h3 className="text-xl md:text-2xl font-bold mb-4 text-purple-300">
                Visiting Hours
              </h3>
              <p className="text-lg text-gray-300">
                Monday – Sunday<br />
                <span className="text-amber-400 font-semibold">10:00 AM – 11:00 PM</span>
              </p>
            </div>
          </div>
        </div>

        {/* Optional Extra Message */}
        <div className="text-center mt-16 md:mt-20 max-w-3xl mx-auto">
          <p className="text-xl text-gray-300">
            For business inquiries, brand partnerships, or event bookings, please email us directly at{" "}
            <span className="text-amber-300 font-medium">business@superbmall.pk</span>
          </p>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-black border-t border-gray-800 py-8 text-center text-gray-500">
        <p>© {new Date().getFullYear()} Superb Mall. All rights reserved.</p>
      </footer>
    </div>
  );
}