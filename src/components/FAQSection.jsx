'use client';

import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import Container from './Common/Container';
import SectionTitle from './Common/SectionTitle';

const faqs = [
  {
    question: 'What interior design services does Aarish Interiors offer in Hyderabad?',
    answer:
      'Aarish Interiors provides end-to-end residential and commercial interior design, including modular kitchens, custom wardrobes, living and bedroom interiors, false ceilings, lighting, 2D & 3D modeling, and complete turnkey execution.',
  },
  {
    question: 'Which cities does Aarish Interiors serve?',
    answer:
      'Our studio is located at Attapur, Upperpally (Pillar No. 190), Hyderabad, and we execute residential and commercial interior projects across Hyderabad, Vijayawada, Bangalore, Mumbai, and Warangal.',
  },
  {
    question: 'Do you provide 3D designs before starting execution?',
    answer:
      'Yes. We create detailed 2D layouts and photorealistic 3D interior models so you can preview finishes, lighting, furniture, and colors before work begins on site.',
  },
  {
    question: 'How do I get a free interior design estimate from Aarish Interiors?',
    answer:
      'You can request a free estimate directly on our Get Estimate page, submit your details on the Contact page, or call/WhatsApp us at +91 9010952596 for a consultation.',
  },
  {
    question: 'Does Aarish Interiors handle turnkey projects for 2BHK, 3BHK, and villas?',
    answer:
      'Yes, we specialize in complete turnkey interior transformations for 2BHK and 3BHK apartments, luxury villas, and commercial offices—managing design, materials, carpentry, electrical, and final handover.',
  },
];

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map((item) => ({
    '@type': 'Question',
    name: item.question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: item.answer,
    },
  })),
};

const FAQSection = () => {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section className="py-20 bg-lightBeige">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <Container>
        <SectionTitle
          title="Frequently Asked Questions"
          subtitle="Clear answers about our interior design process, 3D modeling, and turnkey execution."
        />

        <div className="max-w-3xl mx-auto mt-12 space-y-4">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={index}
                className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? -1 : index)}
                  className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left"
                  aria-expanded={isOpen}
                >
                  <h3 className="text-base md:text-lg font-medium text-heading">
                    {faq.question}
                  </h3>
                  <ChevronDown
                    size={20}
                    className={`text-primary shrink-0 transition-transform duration-300 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-6 pb-5 text-text font-light leading-relaxed border-t border-gray-100 pt-4">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
};

export default FAQSection;
