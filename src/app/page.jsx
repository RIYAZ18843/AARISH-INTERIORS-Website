import Preloader from '../components/Preloader';
import HeroSection from '../components/HeroSection';
import IntroSection from '../components/IntroSection';
import ServicesSection from '../components/ServicesSection';
import ClientLogos from '../components/ClientLogos';
import StatsBanner from '../components/StatsBanner';
import WhyChooseUs from '../components/WhyChooseUs';
import LuxurySection from '../components/LuxurySection';
import AboutAarish from '../components/AboutAarish';
import ExperienceCenter from '../components/ExperienceCenter';
import InteriorServices from '../components/InteriorServices';
import SolutionsGrid from '../components/SolutionsGrid';
import EstimateSection from '../components/EstimateSection';
import FAQSection from '../components/FAQSection';
import FinalCTA from '../components/FinalCTA';

export const metadata = {
  title: 'Aarish Interiors | Luxury Interior Designers in Hyderabad',
  description:
    'Aarish Interiors is a premier luxury interior design firm in Hyderabad specializing in residential, commercial, modular kitchens, and turnkey interior transformations.',
  alternates: {
    canonical: '/',
  },
};

export default function HomePage() {
  return (
    <>
      <Preloader />
      <HeroSection />
      <IntroSection />
      <ServicesSection />
      <ClientLogos />
      <StatsBanner />
      <WhyChooseUs />
      <LuxurySection />
      <AboutAarish />
      <ExperienceCenter />
      <InteriorServices />
      <SolutionsGrid />
      <EstimateSection />
      <FAQSection />
      <FinalCTA />
    </>
  );
}
