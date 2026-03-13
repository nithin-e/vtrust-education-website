import AboutUs from "./components/Aboutus";
import CoursesSection from "./components/Coursessection/Coursessection";
import FAQ from "./components/Faq";

import Gallery from "./components/Gallery";
import HeroCarousel from "./components/hero/HeroCarousel";
import Navbar from "./components/Navbar";
import News from "./components/News";
import Testimonials from "./components/Testimonials";
import UspGrid from "./components/Uspgrid";
import WhyChooseUs from "./components/why/Whychooseus";
import Footer from "./components/Footer"; // Uncommented Footer import

function App() {
  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar />

      <HeroCarousel />
      <CoursesSection />
      <WhyChooseUs />
      <UspGrid />
      <AboutUs />
      <Testimonials />
      <Gallery />

      <News />
      <FAQ />
        <Footer />
    </div>
  );
}

export default App;
