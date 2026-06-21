import Image from "next/image";
import Link from "next/link";

export default function CTABanner() {
  return (
    <section className="relative py-24 overflow-hidden">
      <Image
        src="https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?w=1920&q=80"
        alt="Golden sunset over the Kenyan savanna"
        fill
        className="object-cover"
      />
      <div className="absolute inset-0 bg-teal-900/80" />

      <div className="relative z-10 max-w-4xl mx-auto px-4 text-center text-white">
        <span className="inline-block bg-amber-500 text-white text-xs font-bold px-4 py-1.5 rounded-full mb-6 uppercase tracking-widest">
          Limited Time Offer
        </span>
        <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
          Ready to Experience<br />the Magic of Kenya?
        </h2>
        <p className="text-white/80 text-xl mb-10 max-w-2xl mx-auto leading-relaxed">
          Book any safari or coastal package this month and save up to 20%. The adventure of a lifetime starts here.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/"
            className="bg-amber-500 text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-amber-600 transition-colors"
          >
            Explore Kenya Tours
          </Link>
          <Link
            href="/"
            className="border-2 border-white text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-white hover:text-teal-900 transition-colors"
          >
            Contact Us
          </Link>
        </div>
      </div>
    </section>
  );
}
