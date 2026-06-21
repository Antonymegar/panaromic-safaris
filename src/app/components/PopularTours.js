import Image from "next/image";
import Link from "next/link";

const tours = [
  {
    id: 1,
    title: "Great Wildebeest Migration Safari",
    image: "https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?w=700&q=80",
    duration: "7 Days",
    groupSize: "Max 10",
    rating: 4.9,
    reviews: 214,
    price: 2499,
    badge: "Best Seller",
    category: "Wildlife Safari",
  },
  {
    id: 2,
    title: "Kenyan Coast — Diani, Lamu & Watamu",
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=700&q=80",
    duration: "8 Days",
    groupSize: "Max 12",
    rating: 4.8,
    reviews: 138,
    price: 1899,
    badge: "Featured",
    category: "Beach & Coast",
  },
  {
    id: 3,
    title: "Amboseli & Kilimanjaro Explorer",
    image: "https://images.unsplash.com/photo-1564760055775-d63b17a55c44?w=700&q=80",
    duration: "6 Days",
    groupSize: "Max 8",
    rating: 4.8,
    reviews: 97,
    price: 1699,
    badge: "",
    category: "Safari & Trekking",
  },
];

function Stars({ rating }) {
  return (
    <div className="flex gap-0.5">
      {[1, 2, 3, 4, 5].map((i) => (
        <svg
          key={i}
          className={`w-4 h-4 ${i <= Math.round(rating) ? "text-amber-400" : "text-gray-200"}`}
          fill="currentColor"
          viewBox="0 0 20 20"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
}

export default function PopularTours() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <span className="text-teal-700 font-semibold text-xs uppercase tracking-widest">
            Tour Packages
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mt-3 mb-4">
            Our Most Popular Kenya Tours
          </h2>
          <p className="text-gray-500 text-lg max-w-2xl mx-auto">
            Expertly guided safaris, coastal escapes, and mountain adventures — all in one extraordinary country
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {tours.map((tour) => (
            <div
              key={tour.id}
              className="group bg-white rounded-2xl shadow-md hover:shadow-xl transition-shadow overflow-hidden border border-gray-100"
            >
              <div className="relative aspect-[16/10] overflow-hidden">
                <Image
                  src={tour.image}
                  alt={tour.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                {tour.badge && (
                  <span className="absolute top-4 left-4 bg-teal-700 text-white text-xs font-bold px-3 py-1 rounded-full">
                    {tour.badge}
                  </span>
                )}
                <span className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm text-gray-700 text-xs font-semibold px-3 py-1 rounded-full">
                  {tour.category}
                </span>
              </div>

              <div className="p-5">
                <h3 className="text-gray-900 font-bold text-lg leading-snug mb-3">
                  {tour.title}
                </h3>

                <div className="flex items-center gap-4 text-sm text-gray-500 mb-4">
                  <span className="flex items-center gap-1.5">
                    <svg className="w-4 h-4 text-teal-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    {tour.duration}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <svg className="w-4 h-4 text-teal-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                    {tour.groupSize}
                  </span>
                </div>

                <div className="flex items-center gap-2 mb-4">
                  <Stars rating={tour.rating} />
                  <span className="text-amber-500 font-semibold text-sm">{tour.rating}</span>
                  <span className="text-gray-400 text-sm">({tour.reviews})</span>
                </div>

              </div>
            </div>
          ))}
        </div>

        {/* <div className="text-center mt-12">
          <Link
            href="/tours"
            className="border-2 border-teal-700 text-teal-700 px-8 py-3 rounded-full font-semibold hover:bg-teal-700 hover:text-white transition-all inline-block"
          >
            View All Tours
          </Link>
        </div> */}
      </div>
    </section>
  );
}
