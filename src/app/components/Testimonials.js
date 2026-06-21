const testimonials = [
  {
    name: "Sarah Mitchell",
    location: "New York, USA",
    initials: "SM",
    tour: "Great Migration Safari",
    comment:
      "Witnessing thousands of wildebeest cross the Mara River was the most breathtaking thing I've ever seen. Panaromic safaris positioned us perfectly — it was beyond words!",
  },
  {
    name: "James Oduya",
    location: "London, UK",
    initials: "JO",
    tour: "Diani & Lamu Coast",
    comment:
      "Diani Beach was absolutely stunning, and Lamu's old town felt like stepping back in time. PAnaromic  arranged everything seamlessly — from dhow cruises to fresh seafood spots.",
  },
  {
    name: "Emma van der Berg",
    location: "Amsterdam, Netherlands",
    initials: "EV",
    tour: "Amboseli & Kilimanjaro Explorer",
    comment:
      "Photographing elephants with Kilimanjaro as the backdrop — that image will stay with me forever. Our guide David was incredibly knowledgeable and passionate about Kenya.",
  },
];

export default function Testimonials() {
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <span className="text-teal-700 font-semibold text-xs uppercase tracking-widest">
            Testimonials
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mt-3 mb-4">
            What Our Travelers Say
          </h2>
          <p className="text-gray-500 text-lg max-w-2xl mx-auto">
            Real stories from guests who've experienced the magic of Kenya with us
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((t) => (
            <div
              key={t.name}
              className="bg-white rounded-2xl p-8 shadow-md hover:shadow-lg transition-shadow border border-gray-100 flex flex-col"
            >
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <svg key={i} className="w-5 h-5 text-amber-400" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>

              <svg className="w-8 h-8 text-teal-100 mb-3 shrink-0" fill="currentColor" viewBox="0 0 24 24">
                <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
              </svg>

              <p className="text-gray-600 leading-relaxed italic flex-1">"{t.comment}"</p>

              <div className="mt-6 pt-5 border-t border-gray-100">
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-full bg-teal-700 flex items-center justify-center text-white font-bold text-sm shrink-0">
                    {t.initials}
                  </div>
                  <div>
                    <div className="font-semibold text-gray-900 text-sm">{t.name}</div>
                    <div className="text-xs text-gray-400">{t.location}</div>
                  </div>
                </div>
                <div className="mt-3">
                  <span className="text-xs bg-teal-50 text-teal-700 px-3 py-1 rounded-full font-medium">
                    {t.tour}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
