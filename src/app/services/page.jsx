import PageHeader from '../../components/PageHeader';
import DetailedServicesList from '../../components/DetailedServicesList';
import { siteData } from '../../data/siteData';

export const metadata = {
  title: 'Interior Design Services',
  description:
    'Explore residential, commercial, modular kitchen, wardrobe, false ceiling, and turnkey interior design services by Aarish Interiors in Hyderabad.',
  alternates: {
    canonical: '/services',
  },
};

export default function ServicesPage() {
  return (
    <div className="bg-white">
      <PageHeader
        title="Our Services"
        subtitle="Comprehensive interior solutions designed to elevate your lifestyle."
        imagePaths={siteData.pageBanners.services}
      />
      <DetailedServicesList />
    </div>
  );
}
