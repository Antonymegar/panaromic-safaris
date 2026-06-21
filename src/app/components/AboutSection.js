import Image from "next/image";
import Link from "next/link";

const features = [
  {
    title: "Expert Safari Guides",
    desc: "Our Expert and engaging  guides know every trail, animal, and hidden gem across Kenya.",
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
  },
  {
    title: "Curated Itineraries",
    desc: "Every safari and coastal route is designed to maximise wildlife encounters and culture.",
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
      </svg>
    ),
  },
  {
    title: "Small Group Safaris",
    desc: "Intimate groups of 8–12 ensure a personal, responsible wildlife experience.",
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
      </svg>
    ),
  },
  {
    title: "24/7 On-Ground Support",
    desc: "Our Nairobi operations team is with you every step of your Kenyan journey.",
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z" />
      </svg>
    ),
  },
];

export default function AboutSection() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Image block */}
          <div className="relative">
            <div className="relative w-full aspect-[4/3] rounded-2xl overflow-hidden shadow-xl">
              <Image
                src="https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?w=900&q=80"
                alt="Safari vehicle watching a herd of elephants on the Kenyan savanna"
                fill
                className="object-cover"
              />
            </div>
            <div className="absolute -bottom-5 -right-5 bg-amber-500 text-white p-6 rounded-2xl shadow-xl hidden md:block">
              <div className="text-4xl font-bold leading-none">12+</div>
              <div className="text-sm font-semibold mt-1 text-amber-100">Years in Kenya</div>
            </div>
            <div className="absolute -top-5 -left-5 bg-teal-700 text-white px-5 py-4 rounded-2xl shadow-lg hidden md:block">
              <div className="text-3xl font-bold leading-none">98%</div>
              <div className="text-xs font-medium mt-1 text-teal-100">Guest Satisfaction</div>
            </div>
          </div>

          {/* Content */}
          <div>
            <span className="text-teal-700 font-semibold text-xs uppercase tracking-widest">
              About Panaromic  Safaris
            </span>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mt-3 mb-6 leading-tight">
              Kenya's Most Trusted{" "}
              <span className="text-teal-700">Safari Specialists</span>
            </h2>
            <p className="text-gray-600 text-lg leading-relaxed mb-8">
              For over a decade, Panaromic Safaris has been Kenya's go-to safari and travel operator. From
              witnessing the Great Migration up close to unwinding on Diani's white sands, we craft
              experiences that go beyond the ordinary — connecting you with the raw, breathtaking beauty of Kenya.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-8">
              {features.map((f) => (
                <div key={f.title} className="flex gap-4">
                  <div className="bg-teal-50 text-teal-700 p-3 rounded-xl h-fit shrink-0">
                    {f.icon}
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-1 text-sm">{f.title}</h4>
                    <p className="text-gray-500 text-sm leading-relaxed">{f.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* <Link
              href="/about"
              className="bg-teal-700 text-white px-8 py-3.5 rounded-full font-semibold hover:bg-teal-800 transition-colors inline-block"
            >
              Learn More About Us
            </Link> */}
          </div>
        </div>
      </div>
    </section>
  );
}
