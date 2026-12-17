import PageHeader from '../../components/PageHeader';
import PortfolioGallery from '../../components/PortfolioGallery';
import { siteData } from '../../data/siteData';

export const metadata = {
  title: 'Portfolio & Client Projects',
  description:
    'Browse completed luxury residential and commercial interior design projects by Aarish Interiors across Hyderabad and India.',
  alternates: {
    canonical: '/portfolio',
  },
};

export default function PortfolioPage() {
  return (
    <div className="bg-white">
      <PageHeader
        title="Client Projects"
        subtitle="A showcase of our most exquisite interior design transformations."
        imagePaths={siteData.pageBanners.portfolio}
      />
      <PortfolioGallery />
    </div>
  );
}
