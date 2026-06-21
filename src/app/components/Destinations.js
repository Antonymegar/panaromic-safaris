import Image from "next/image";
import Link from "next/link";

const destinations = [
  {
    name: "Masai Mara, Rift Valley",
    image: "https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?w=700&q=80",
    tours: 28,
    badge: "Popular",
  },
  {
    name: "Diani Beach, Mombasa",
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=700&q=80",
    tours: 18,
    badge: "Trending",
  },
  {
    name: "Amboseli National Park",
    image: "https://images.unsplash.com/photo-1564760055775-d63b17a55c44?w=700&q=80",
    tours: 20,
    badge: "",
  },
  {
    name: "Lamu Island, Coast",
    image: "https://images.unsplash.com/photo-1499678329028-101435549a4e?w=700&q=80",
    tours: 14,
    badge: "New",
  },
  {
    name: "Mt. Kenya, Central",
    image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=700&q=80",
    tours: 16,
    badge: "",
  },
  {
    name: "Tsavo National Park",
    image: "https://images.unsplash.com/photo-1546182990-dffeafbe841d?w=700&q=80",
    tours: 22,
    badge: "",
  },
];

export default function Destinations() {
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <span className="text-teal-700 font-semibold text-xs uppercase tracking-widest">
            Top Destinations
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mt-3 mb-4">
            Iconic Kenyan Destinations
          </h2>
          <p className="text-gray-500 text-lg max-w-2xl mx-auto">
            From sweeping savannahs and snow-capped peaks to turquoise coral coastlines — Kenya has it all
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {destinations.map((dest) => (
            <Link
              key={dest.name}
              href="/"
              className="group relative rounded-2xl overflow-hidden aspect-[4/3] block shadow-md hover:shadow-xl transition-shadow"
            >
              <Image
                src={dest.image}
                alt={dest.name}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent" />
              {dest.badge && (
                <span className="absolute top-4 left-4 bg-amber-500 text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wide">
                  {dest.badge}
                </span>
              )}
              <div className="absolute bottom-0 left-0 right-0 p-5">
                <h3 className="text-white font-bold text-xl">{dest.name}</h3>
                <p className="text-white/75 text-sm mt-1">{dest.tours} Tours Available</p>
              </div>
            </Link>
          ))}
        </div>

        {/* <div className="text-center mt-12">
          <Link
            href="/destinations"
            className="border-2 border-teal-700 text-teal-700 px-8 py-3 rounded-full font-semibold hover:bg-teal-700 hover:text-white transition-all inline-block"
          >
            View All Destinations
          </Link>
        </div> */}
      </div>
    </section>
  );
}
