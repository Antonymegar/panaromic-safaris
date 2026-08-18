import Link from "next/link";

// const footerLinks = {
//   "Quick Links": ["Home", "About Us", "Destinations", "Tour Packages", "Gallery", "Contact"],
//   Destinations: ["Masai Mara", "Diani Beach", "Amboseli Park", "Lamu Island", "Mt. Kenya", "Tsavo"],
//   Support: ["FAQs", "Booking Guide", "Travel Insurance", "Visa Information", "Cancellation Policy"],
// };

const socialLinks = [
  {
    label: "Facebook",
    url:"https://web.facebook.com/profile.php?id=61593066407012",
    path: "M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z",
  },
  {
    label: "Instagram",
    url:"https://www.instagram.com/panaromicsafaris/",
    path: "M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37zM17.5 6.5h.01M6.5 6.5A11.5 11.5 0 002 12a11.5 11.5 0 004.5 9h11A11.5 11.5 0 0022 12a11.5 11.5 0 00-4.5-9h-11z",
  },
  // {
  //   label: "Twitter / X",
  //   path: "M23 3a10.9 10.9 0 01-3.14 1.53 4.48 4.48 0 00-7.86 3v1A10.66 10.66 0 013 4s-4 9 5 13a11.64 11.64 0 01-7 2c9 5 20 0 20-11.5a4.5 4.5 0 00-.08-.83A7.72 7.72 0 0023 3z",
  // },
  // {
  //   label: "YouTube",
  //   path: "M22.54 6.42a2.78 2.78 0 00-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46a2.78 2.78 0 00-1.95 1.96A29 29 0 001 11.75a29 29 0 00.46 5.33A2.78 2.78 0 003.41 19.1C5.12 19.56 12 19.56 12 19.56s6.88 0 8.59-.46a2.78 2.78 0 001.95-1.95 29 29 0 00.46-5.25 29 29 0 00-.46-5.33z M10 15.5l5.19-3-5.19-3v6z",
  // },
];

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex flex-col md:flex-row md:items-start gap-10 mb-12">
          {/* Brand column */}
          <div className="max-w-sm">
            <Link href="/" className="text-2xl font-bold">
              <span className="text-white">Panaromic</span>
              <span className="text-amber-400">Safaris</span>
            </Link>
            <p className="text-gray-400 mt-4 leading-relaxed text-sm">
              Kenya's trusted safari and travel specialists. Let us craft the ultimate Kenyan adventure for you.
            </p>
          <div className="mt-8">
            <span className="mt-6">Contact us </span>
          </div>
          
          <div className="mt-8">
           
            <ul className="space-y-3">
              <li className="flex items-center gap-3 text-gray-400 hover:text-white transition-colors">
                <span className="bg-gray-800 w-9 h-9 rounded-full flex items-center justify-center shrink-0">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </span>
                <a href="mailto:info@panaromicsafaris.co.ke" className="text-sm">
                  info@panaromicsafaris.co.ke
                </a>
              </li>

              <li className="flex items-center gap-3 text-gray-400 hover:text-white transition-colors">
                <span className="bg-gray-800 w-9 h-9 rounded-full flex items-center justify-center shrink-0">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 5a2 2 0 012-2h2.28a1 1 0 01.99.86l.6 4.2a1 1 0 01-.53 1.03l-1.7.85a11.05 11.05 0 005.4 5.4l.85-1.7a1 1 0 011.03-.53l4.2.6a1 1 0 01.86.99V19a2 2 0 01-2 2h-1C9.4 21 3 14.6 3 6.5V5z" />
                  </svg>
                </span>
                <a href="tel:+254720651394" className="text-sm">
                  +254 720 651 394
                </a>
                /
                <a href="tel:+254791620639" className="text-sm">
                  +254 791 620 639
                </a>
              </li>
            </ul>
          </div>
           <div className="flex gap-3 mt-6">
              {socialLinks.map((s) => (
                <a
                  key={s.label}
                  href={s.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="bg-gray-800 hover:bg-teal-700 text-gray-400 hover:text-white w-10 h-10 rounded-full flex items-center justify-center transition-colors"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d={s.path} />
                  </svg>
                </a>
              ))}
            </div>

            {/* Subscribe for safari tips & deals
            <div className="mt-6">
              <p className="text-gray-400 text-sm mb-3">Subscribe for safari tips & deals:</p>
              <div className="flex gap-2">
                <input
                  type="email"
                  placeholder="Your email address"
                  className="bg-gray-800 border border-gray-700 text-gray-300 placeholder-gray-500 px-4 py-2.5 rounded-lg flex-1 text-sm outline-none focus:border-teal-500 transition-colors"
                />
                <button className="bg-teal-700 text-white px-4 py-2.5 rounded-lg font-medium text-sm hover:bg-teal-600 transition-colors shrink-0">
                  Join
                </button>
              </div>
            </div>
            */}
          </div>

          {/* Quick Links, Destinations, Support — commented out
          {Object.entries(footerLinks).map(([heading, links]) => (
            <div key={heading}>
              <h4 className="font-semibold text-white mb-5 text-sm">{heading}</h4>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link}>
                    <Link href="#" className="text-gray-400 hover:text-teal-400 text-sm transition-colors">
                      {link}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
          */}
        </div>

        <div className="border-t border-gray-800 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-gray-500 text-sm">
            © {new Date().getFullYear()} Panaromic Safaris. All rights reserved.
          </p>
          <div className="flex gap-6">
            <Link href="#" className="text-gray-500 hover:text-gray-300 text-sm transition-colors">Privacy Policy</Link>
            <Link href="#" className="text-gray-500 hover:text-gray-300 text-sm transition-colors">Terms of Service</Link>
            <Link href="#" className="text-gray-500 hover:text-gray-300 text-sm transition-colors">Cookie Policy</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
