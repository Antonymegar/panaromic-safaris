const partners = [
  {
    name: "Mara Conservancy",
    src: "/profitablehospitality.png",
    alt: "Mara Conservancy logo",
    href: "https://www.profitablehospitality.co.ke/",
  },
 
];

export default function Partners() {
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <span className="text-teal-700 font-semibold text-xs uppercase tracking-widest">
            Our Partners
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mt-3 mb-4">
            Trusted By Leading Names
          </h2>
          <p className="text-gray-500 text-lg max-w-2xl mx-auto">
            We work with respected organisations across Kenya to deliver
            unforgettable experiences
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-6">
          {partners.map((p) => (
            <a
              key={p.name}
              href={p.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Visit ${p.name} website`}
              className="group w-full sm:w-[calc(50%-12px)] lg:w-[calc(25%-18px)] h-48 sm:h-56 bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-lg hover:border-teal-200 transition-all flex items-center justify-center p-8"
            >
              <img
                src={p.src}
                alt={p.alt}
                loading="lazy"
                className="max-h-full max-w-full object-contain opacity-90  max-h-full max-w-full object-contain grayscale opacity-70 group-hover:grayscale-0 group-hover:opacity-100 transition duration-300"
              />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}