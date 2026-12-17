import PageHeader from '../../components/PageHeader';
import EstimateSection from '../../components/EstimateSection';
import FinalCTA from '../../components/FinalCTA';
import { siteData } from '../../data/siteData';

export const metadata = {
  title: 'Contact Us',
  description:
    'Contact Aarish Interiors in Attapur, Upperpally, Hyderabad. Call +91 9010952596 or book an interior design consultation today.',
  alternates: {
    canonical: '/contact',
  },
};

export default function ContactPage() {
  return (
    <div className="bg-white">
      <PageHeader
        title="Contact Us"
        subtitle="We would love to hear from you. Let's start the conversation."
        imagePaths={siteData.pageBanners.contact}
      />
      <EstimateSection />
      <FinalCTA />
    </div>
  );
}
