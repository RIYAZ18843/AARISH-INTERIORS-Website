'use client';

import React from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { Award, CheckCircle2, PhoneCall } from 'lucide-react';
import Container from './Common/Container';
import Button from './Common/Button';
import aarishCeo from '../assets/aarish_ceo.jpeg';

const AboutAarish = () => {
  return (
    <section className="relative py-24 md:py-32 bg-[#0c1013] text-white overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary/10 rounded-full blur-3xl pointer-events-none -mr-20 -mt-20"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl pointer-events-none -ml-20 -mb-20"></div>

      <Container className="relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column - Founder / CEO Photo Showcase */}
          <motion.div 
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-5 flex justify-center"
          >
            <div className="relative w-full max-w-md group">
              {/* Outer decorative golden border / frame glow */}
              <div className="absolute -inset-2 bg-gradient-to-tr from-primary/30 via-transparent to-primary/20 rounded-3xl blur-md group-hover:blur-lg transition-all duration-500 opacity-70"></div>
              
              <div className="relative rounded-2xl overflow-hidden aspect-[3/4] border border-white/10 shadow-2xl bg-neutral-900">
                <img 
                  src={aarishCeo?.src || aarishCeo} 
                  alt="Azhar - CEO & Founder, Aarish Interiors" 
                  width={800}
                  height={1000}
                  className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                  loading="lazy"
                />
                
                {/* Subtle gradient vignette at bottom */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent"></div>

                {/* Founder Info Overlay on Photo */}
                <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8">
                  <div className="inline-block px-3 py-1 rounded-full bg-primary/20 border border-primary/40 text-primary text-xs font-medium tracking-wider uppercase mb-2">
                    Founder & CEO
                  </div>
                  <h3 className="text-2xl md:text-3xl font-serif font-medium text-white">
                    Azhar
                  </h3>
                  <p className="text-gray-300 text-sm mt-1">
                    Visionary Leader & Principal Designer
                  </p>
                </div>
              </div>

              {/* Floating Experience Badge */}
              <div className="absolute -bottom-5 -right-3 md:-right-6 bg-white text-darkGreen px-5 py-3 rounded-2xl shadow-xl border border-gray-100 flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary shrink-0">
                  <Award size={22} />
                </div>
                <div>
                  <p className="text-xs uppercase tracking-wider text-gray-500 font-semibold">Experience</p>
                  <p className="text-base font-bold text-heading">9+ Years</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Column - Story & About Aarish Details */}
          <motion.div 
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:col-span-7 flex flex-col justify-center"
          >
            <div className="inline-flex items-center gap-2 text-primary font-medium tracking-[0.2em] text-xs md:text-sm uppercase mb-4">
              <span className="w-8 h-[2px] bg-primary"></span>
              About Aarish Interiors
            </div>

            <h2 className="text-3xl md:text-5xl font-serif font-medium mb-6 leading-tight text-white">
              Crafting Spaces That Reflect <span className="text-primary italic">Timeless Luxury</span>
            </h2>

            <p className="text-base md:text-lg text-gray-300 mb-6 leading-relaxed font-light">
              With a passion for design and an unwavering commitment to excellence, Aarish Interiors has been transforming spaces into extraordinary living environments. Led by visionary founder Azhar, our comprehensive approach ensures every project is a masterpiece of form, comfort, and architectural elegance.
            </p>

            <p className="text-sm md:text-base text-gray-400 mb-8 leading-relaxed font-light">
              From bespoke residential havens to functional commercial spaces, we combine modern aesthetics with personalized craftsmanship to turn your design dreams into reality.
            </p>

            {/* Value Highlights */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-10 pt-4 border-t border-white/10">
              <div className="flex items-center gap-2 text-gray-200">
                <CheckCircle2 size={18} className="text-primary shrink-0" />
                <span className="text-sm font-medium">300+ Dream Homes</span>
              </div>
              <div className="flex items-center gap-2 text-gray-200">
                <CheckCircle2 size={18} className="text-primary shrink-0" />
                <span className="text-sm font-medium">Bespoke 3D Modeling</span>
              </div>
              <div className="flex items-center gap-2 text-gray-200">
                <CheckCircle2 size={18} className="text-primary shrink-0" />
                <span className="text-sm font-medium">Turnkey Execution</span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-4">
              <Link href="/about">
                <Button variant="primary" className="px-8 py-3.5 text-base tracking-wide shadow-lg shadow-primary/20">
                  Read Our Story
                </Button>
              </Link>
              <a 
                href="https://wa.me/919010952596" 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full border border-white/20 text-white hover:bg-white hover:text-darkGreen transition-all duration-300 text-base font-medium"
              >
                <PhoneCall size={18} className="text-primary" />
                <span>Talk with Azhar</span>
              </a>
            </div>
          </motion.div>

        </div>
      </Container>
    </section>
  );
};

export default AboutAarish;
