import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Destinations from "./components/Destinations";
import PopularTours from "./components/PopularTours";
import StatsSection from "./components/StatsSection";
import AboutSection from "./components/AboutSection";
import Testimonials from "./components/Testimonials";
import Partners from "./components/Partners";
import Gallery from "./components/Gallery";
import CTABanner from "./components/CTABanner";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="pt-16 lg:pt-20">
        <Hero />
        <Destinations />
        <PopularTours />
        <StatsSection />
        <AboutSection />
        <Testimonials />
        <Gallery />
        <Partners/>
        <CTABanner />
      </main>
      <Footer />
    </>
  );
}
