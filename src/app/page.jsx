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
  title: {
    absolute: 'Best Home Interiors in Hyderabad | Top Interior Designers',
  },
  description:
    'Looking for the best home interiors in Hyderabad? Explore stylish, modern and affordable interior designs from expert designers. Get a free consultation today.',
  alternates: {
    canonical: 'https://www.aarishinteriors.in/',
  },
  openGraph: {
    title: 'Best Home Interiors in Hyderabad | Top Interior Designers',
    description:
      'Looking for the best home interiors in Hyderabad? Explore stylish, modern and affordable interior designs from expert designers. Get a free consultation today.',
    url: 'https://www.aarishinteriors.in/',
    siteName: 'Aarish Interiors',
    type: 'website',
    locale: 'en_IN',
    images: [
      {
        url: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?q=80&w=1200&h=630&auto=format&fit=crop',
        width: 1200,
        height: 630,
        alt: 'Aarish Interiors Luxury Living Space',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Best Home Interiors in Hyderabad | Top Interior Designers',
    description:
      'Looking for the best home interiors in Hyderabad? Explore stylish, modern and affordable interior designs from expert designers. Get a free consultation today.',
    images: [
      'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?q=80&w=1200&h=630&auto=format&fit=crop',
    ],
  },
};

const localBusinessJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
  name: 'Aarish Interiors',
  url: 'https://www.aarishinteriors.in/',
  image: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?q=80&w=1200&h=630&auto=format&fit=crop',
  telephone: '+91-9010952596',
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Attapur, Upperpally, Pillar No. 190',
    addressLocality: 'Hyderabad',
    addressRegion: 'Telangana',
    postalCode: '500048',
    addressCountry: 'IN',
  },
};

const organizationJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'Aarish Interiors',
  url: 'https://www.aarishinteriors.in/',
  contactPoint: {
    '@type': 'ContactPoint',
    telephone: '+91-9010952596',
    contactType: 'customer service',
  },
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Attapur, Upperpally, Pillar No. 190',
    addressLocality: 'Hyderabad',
    addressRegion: 'Telangana',
    postalCode: '500048',
    addressCountry: 'IN',
  },
};

const websiteJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: 'Aarish Interiors',
  url: 'https://www.aarishinteriors.in/',
  inLanguage: 'en-IN',
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
      />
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
