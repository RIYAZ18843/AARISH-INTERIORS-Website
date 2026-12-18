import './globals.css';
import Script from 'next/script';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import ScrollToTop from '../components/ScrollToTop';
import LenisProvider from '../components/LenisProvider';
import AIChatbot from '../components/AIChatbot';
import WhatsAppButton from '../components/WhatsAppButton';

export const metadata = {
  metadataBase: new URL('https://www.aarishinteriors.in'),
  title: {
    default: 'Aarish Interiors | Luxury Interior Design in Hyderabad',
    template: '%s | Aarish Interiors',
  },
  description:
    'Aarish Interiors is a premier luxury interior design firm in Hyderabad specializing in residential, commercial, modular kitchens, and turnkey interior transformations.',
  keywords: [
    'Aarish Interiors',
    'interior design Hyderabad',
    'luxury interior designers',
    'residential interior design',
    'commercial interior design',
    'modular kitchen Hyderabad',
    'turnkey interiors',
  ],
  authors: [{ name: 'Aarish Interiors' }],
  verification: {
    google: 'i0vOnHxVTI45ZEgUy9DO64tP0TR2_Cnv5Wl9o_1o5ws',
  },
  icons: {
    icon: '/favicon.svg',
  },
  openGraph: {
    title: 'Aarish Interiors | Luxury Interior Design',
    description:
      'Transforming spaces into extraordinary masterpieces. Premier interior design firm for luxury living in Hyderabad and across India.',
    url: 'https://www.aarishinteriors.in',
    siteName: 'Aarish Interiors',
    type: 'website',
    locale: 'en_IN',
    images: [
      {
        url: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?q=80&w=1200&auto=format&fit=crop',
        width: 1200,
        height: 630,
        alt: 'Aarish Interiors Luxury Living Space',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Aarish Interiors | Luxury Interior Design',
    description:
      'Transforming spaces into extraordinary masterpieces. Premier interior design firm for luxury living.',
    images: [
      'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?q=80&w=1200&auto=format&fit=crop',
    ],
  },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'InteriorDesigner',
  name: 'Aarish Interiors',
  url: 'https://www.aarishinteriors.in',
  telephone: '+91-9010952596',
  email: 'aarishinteriors@gmail.com',
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Attapur, Upperpally, Pillar No. 190',
    addressLocality: 'Hyderabad',
    addressRegion: 'Telangana',
    postalCode: '500048',
    addressCountry: 'IN',
  },
  areaServed: ['Hyderabad', 'Vijayawada', 'Bangalore', 'Mumbai', 'Warangal'],
  sameAs: ['https://www.instagram.com/aarish_interiors?igsh=MW5pNzhibGV0Y3lw'],
  image: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?q=80&w=1200&auto=format&fit=crop',
  description:
    'Premium luxury interior design firm specializing in residential, commercial, modular kitchen, and turnkey interior transformations.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en-IN">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="preconnect" href="https://images.unsplash.com" />
        <link
          href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400..900;1,400..900&family=Poppins:ital,wght@0,100;0,200;0,300;0,400;0,500;0,600;0,700;0,800;0,900;1,100;1,200;1,300;1,400;1,500;1,600;1,700;1,800;1,900&display=swap"
          rel="stylesheet"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="font-sans text-text antialiased min-h-screen flex flex-col bg-lightBeige">
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-0M8HXJP95V"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-0M8HXJP95V');
          `}
        </Script>

        <LenisProvider>
          <ScrollToTop />
          <Navbar />
          <main className="flex-grow">{children}</main>
          <Footer />
          <AIChatbot />
          <WhatsAppButton />
        </LenisProvider>
      </body>
    </html>
  );
}
