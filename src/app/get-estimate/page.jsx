import PageHeader from '../../components/PageHeader';
import EstimateSection from '../../components/EstimateSection';
import { siteData } from '../../data/siteData';

export const metadata = {
  title: 'Get Free Interior Estimate',
  description:
    'Request a free, transparent interior design estimate for your home, apartment, villa, or office from Aarish Interiors.',
  alternates: {
    canonical: '/get-estimate',
  },
};

export default function GetEstimatePage() {
  return (
    <div className="bg-white">
      <PageHeader
        title="Get Your Free Estimate"
        subtitle="Take the first step towards your dream space."
        imagePaths={siteData.pageBanners.estimate}
      />
      <EstimateSection />
    </div>
  );
}
