import PageHeader from '../../components/PageHeader';
import OurMission from '../../components/OurMission';
import TeamSection from '../../components/TeamSection';
import { siteData } from '../../data/siteData';

export const metadata = {
  title: 'About Us',
  description:
    'Learn about Aarish Interiors, founded by Azhar in Hyderabad. Discover our mission, design philosophy, and 2D/3D interior design expertise.',
  alternates: {
    canonical: '/about',
  },
};

export default function AboutPage() {
  return (
    <div className="bg-white">
      <PageHeader
        title="About Aarish Interiors"
        subtitle="Discover our passion for creating extraordinary living spaces."
        imagePaths={siteData.pageBanners.about}
      />
      <OurMission />
      <TeamSection />
    </div>
  );
}
