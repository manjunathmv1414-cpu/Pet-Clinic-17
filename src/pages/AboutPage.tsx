import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';
import { CLINIC_IMAGES, CLINIC_INFO, TRUST_PILLARS } from '../data/clinicData';
import { EditorialImage, VeterinaryLineIllustration } from '../components/MedicalGraphics';
import { Reveal } from '../components/Reveal';

export const AboutPage: React.FC = () => {
  return (
    <div className="pt-28 pb-20">
      {/* Header */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-6">
            <p className="text-xs font-semibold tracking-wider uppercase text-[#173F35]/70">
              About Our Clinic
            </p>
            <h1 className="text-4xl sm:text-5xl font-semibold tracking-tight text-[#173F35] leading-[1.08]">
              Calm Architectural Spaces.{' '}
              <span className="font-serif italic font-normal">Rigorous Veterinary Medicine.</span>
            </h1>
            <p className="text-base sm:text-lg text-[#252C2A]/80 leading-relaxed">
              {CLINIC_INFO.fullName} was founded on a simple conviction: modern veterinary hospitals should pair diagnostic depth with environments that actively lower stress for dogs, cats, and their guardians.
            </p>
            <div className="flex flex-wrap gap-4 pt-2">
              <Link
                to="/book"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#F2B9A5] text-[#173F35] text-sm font-semibold hover:bg-[#e8a892] transition-colors"
              >
                <span>Schedule a Visit</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/veterinarians"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full border border-[#173F35]/20 text-[#173F35] text-sm font-semibold hover:bg-[#173F35]/5 transition-colors"
              >
                <span>Meet Our Doctors</span>
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-3xl overflow-hidden border border-[#173F35]/10">
              <EditorialImage
                src={CLINIC_IMAGES.wellnessRoom}
                alt="Sunlit natural oak waiting lounge and exam suite inside Alder & Grove"
                aspectClass="aspect-[4/3]"
                priority
              />
            </div>
          </div>
        </div>
      </section>

      {/* Clinical Principles */}
      <section className="bg-white border-y border-[#173F35]/10 py-20 px-5 sm:px-8">
        <div className="max-w-7xl mx-auto">
          <Reveal>
            <div className="max-w-2xl mb-12 space-y-3">
              <p className="text-xs font-semibold tracking-wider uppercase text-[#173F35]/70">
                Clinical Standards
              </p>
              <h2 className="text-3xl sm:text-4xl font-semibold text-[#173F35]">
                Four Pillars Behind{' '}
                <span className="font-serif italic font-normal">Every Consultation.</span>
              </h2>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {TRUST_PILLARS.map((pillar, i) => {
              const variants = ['stethoscope', 'microscope', 'care-plan', 'compassion'] as const;
              return (
                <div
                  key={pillar.id}
                  className="rounded-3xl bg-[#FAF7EF] border border-[#173F35]/10 p-7 space-y-4"
                >
                  <VeterinaryLineIllustration variant={variants[i]} className="w-12 h-12" />
                  <p className="text-xs font-semibold text-[#173F35]/60">{pillar.statusTag}</p>
                  <h3 className="text-lg font-semibold text-[#173F35]">{pillar.label}</h3>
                  <p className="text-sm text-[#252C2A]/78 leading-relaxed">{pillar.detail}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Care Philosophy */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 py-20">
        <div className="bg-[#173F35] text-[#FAF7EF] rounded-3xl p-8 sm:p-14 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-5">
            <h2 className="text-3xl sm:text-4xl font-semibold leading-tight">
              Transparent Medicine,{' '}
              <span className="font-serif italic font-normal text-[#F2B9A5]">
                Zero Rushed Decisions.
              </span>
            </h2>
            <p className="text-sm sm:text-base text-[#FAF7EF]/80 leading-relaxed">
              We share digital radiographs, lab values, and itemized treatment options openly with every pet parent so you feel fully informed—never pressured—when caring for your companion.
            </p>
            <ul className="space-y-3 pt-2 text-sm text-[#C7E8D5]">
              {[
                'Written treatment estimates before diagnostics or procedures begin',
                'Direct veterinarian callbacks with lab interpretations',
                'Dedicated quiet feline wing and floor-level large-dog exams',
              ].map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-[#F2B9A5] shrink-0 mt-1" />
                  <span className="text-[#FAF7EF]/90">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-2xl overflow-hidden border border-[#FAF7EF]/15">
              <EditorialImage
                src={CLINIC_IMAGES.surgicalSuite}
                alt="Modern veterinary surgical theatre and imaging wing"
                aspectClass="aspect-[16/10]"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
