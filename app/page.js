import Navbar from "../components/navbar";
import HeroSection from "../components/HeroSection";
import PartenerSection from "../components/PartenerSection";
import FeatureSection from "../components/FeatureSection";
import SecuritySection from "../components/SecuritySection";
import CTASection from "../components/CTASection";
import TestimonialSection from "../components/TestimonialSection";
import Footer from "../components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <HeroSection />
      <PartenerSection />
      <FeatureSection />
      <SecuritySection />
      <CTASection />
      <TestimonialSection />
      <Footer />
    </>
  );
}
