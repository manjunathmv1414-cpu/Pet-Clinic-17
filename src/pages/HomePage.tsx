import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Phone,
  Mail,
  MapPin,
  Clock,
  MessageCircle,
  ShieldCheck,
} from 'lucide-react';
import {
  CLINIC_IMAGES,
  CLINIC_INFO,
  TRUST_PILLARS,
  VETERINARY_SERVICES,
  VETERINARIANS,
  CLINIC_FACILITIES,
  HEALTHCARE_JOURNEY,
  PATIENT_STORIES,
  KNOWLEDGE_ARTICLES,
  type HealthArticle,
} from '../data/clinicData';
import {
  EditorialImage,
  ServiceMedicalIcon,
  VeterinaryLineIllustration,
} from '../components/MedicalGraphics';
import { AppointmentSection } from '../components/AppointmentSection';
import { ClinicMap } from '../components/ClinicMap';
import { Reveal } from '../components/Reveal';

const ARTICLE_CATEGORIES: Array<'All' | HealthArticle['category']> = [
  'All',
  'Preventive Care',
  'Cat Health',
  'Dog Health',
  'Pet Nutrition',
  'Vaccination Guide',
  'Veterinary Advice',
];

const TRUST_REASONS = [
  {
    title: 'Experienced Veterinary Professionals',
    description:
      'Every patient is examined by a licensed Doctor of Veterinary Medicine who collaborates closely across surgery, imaging, and internal medicine.',
    variant: 'stethoscope' as const,
  },
  {
    title: 'Individualized Treatment Plans',
    description:
      'We tailor vaccination schedules, nutrition, and surgical pain management to your pet’s age, breed genetics, and daily home routine.',
    variant: 'care-plan' as const,
  },
  {
    title: 'Modern Healthcare Facilities',
    description:
      'Digital flat-panel radiography, abdominal ultrasound, positive-pressure surgery, and rapid on-site blood chemistry operate under one roof.',
    variant: 'microscope' as const,
  },
  {
    title: 'Compassionate Approach to Every Pet',
    description:
      'Canine and feline wings are acoustically separated with warm exam surfaces, unhurried appointment blocks, and gentle handling.',
    variant: 'compassion' as const,
  },
];

export const HomePage: React.FC = () => {
  const [activeStoryIndex, setActiveStoryIndex] = useState(0);
  const [selectedArticleCat, setSelectedArticleCat] = useState<'All' | HealthArticle['category']>('All');

  const filteredArticles =
    selectedArticleCat === 'All'
      ? KNOWLEDGE_ARTICLES.slice(0, 3)
      : KNOWLEDGE_ARTICLES.filter((a) => a.category === selectedArticleCat).slice(0, 3);

  const activeStory = PATIENT_STORIES[activeStoryIndex];

  return (
    <div>
      {/* B. CREATIVE HERO SECTION */}
      <section className="relative bg-[#173F35] text-[#FAF7EF] pt-28 pb-16 lg:pt-32 lg:pb-24 overflow-hidden">
        {/* Organic editorial background arcs */}
        <svg
          viewBox="0 0 800 800"
          fill="none"
          className="pointer-events-none absolute -top-32 -right-32 w-[680px] h-[680px] opacity-15"
          aria-hidden="true"
        >
          <circle cx="400" cy="400" r="360" stroke="#C7E8D5" strokeWidth="1.2" />
          <circle cx="400" cy="400" r="270" stroke="#F2B9A5" strokeWidth="1" strokeDasharray="6 10" />
        </svg>

        <div className="relative max-w-7xl mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Typography & Conversion Column */}
            <div className="lg:col-span-6 space-y-7">
              <p className="text-xs sm:text-sm font-medium tracking-wide text-[#C7E8D5]">
                {CLINIC_INFO.tagline}
              </p>

              <h1 className="text-4xl sm:text-5xl xl:text-[3.75rem] font-semibold tracking-tight leading-[1.06] text-[#FAF7EF]">
                Exceptional Care for{' '}
                <span className="font-serif italic font-normal text-[#F2B9A5]">
                  Every Little Life.
                </span>
              </h1>

              <p className="text-base sm:text-lg text-[#FAF7EF]/82 leading-relaxed max-w-xl">
                Modern veterinary care, compassionate professionals and healthier, happier lives for the pets who mean everything to you.
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-1">
                <Link
                  to="/book"
                  className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-[#F2B9A5] text-[#173F35] text-sm font-semibold hover:bg-[#e8a892] transition-colors duration-150 whitespace-nowrap"
                >
                  <span>Book a Consultation</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <a
                  href="#services"
                  className="inline-flex items-center justify-center px-6 py-3.5 rounded-full border border-[#FAF7EF]/25 text-[#FAF7EF] text-sm font-medium hover:bg-[#FAF7EF]/10 transition-colors duration-150 whitespace-nowrap"
                >
                  Explore Our Services
                </a>
              </div>

              <div className="pt-4 border-t border-[#FAF7EF]/15 grid grid-cols-2 sm:grid-cols-3 gap-6 text-xs text-[#FAF7EF]/75">
                <div>
                  <span className="block text-[#C7E8D5] font-semibold text-sm">Same-Day Lab</span>
                  <span className="mt-0.5 block">On-site hematology &amp; X-ray</span>
                </div>
                <div>
                  <span className="block text-[#C7E8D5] font-semibold text-sm">Feline &amp; Canine Wings</span>
                  <span className="mt-0.5 block">Calm separated exam rooms</span>
                </div>
                <div className="col-span-2 sm:col-span-1">
                  <span className="block text-[#C7E8D5] font-semibold text-sm">Direct Triage</span>
                  <span className="mt-0.5 block tabular-nums">{CLINIC_INFO.phoneDisplay}</span>
                </div>
              </div>
            </div>

            {/* Right Organic Arch Cutout Pet Photography */}
            <div className="lg:col-span-6 relative">
              <div className="relative mx-auto max-w-xl lg:max-w-none">
                {/* Organic background shape */}
                <div
                  aria-hidden="true"
                  className="absolute -inset-3 sm:-inset-4 rounded-t-[160px] rounded-b-[40px] border border-[#C7E8D5]/25 pointer-events-none"
                />

                <div className="relative rounded-t-[150px] rounded-b-[32px] overflow-hidden shadow-2xl">
                  <EditorialImage
                    src={CLINIC_IMAGES.heroCompanion}
                    alt="Veterinarian gently examining a happy golden retriever and tabby cat in a sunlit clinic suite"
                    aspectClass="aspect-[4/3]"
                    priority
                  />
                </div>

                {/* Floating Medical Information Card 1 */}
                <div className="hidden sm:flex items-center gap-3.5 absolute -bottom-5 -left-4 lg:-left-8 bg-[#FAF7EF] text-[#173F35] rounded-2xl px-5 py-4 shadow-lg border border-[#173F35]/10 max-w-[260px]">
                  <div className="w-10 h-10 rounded-xl bg-[#C7E8D5] flex items-center justify-center shrink-0">
                    <ShieldCheck className="w-5 h-5 text-[#173F35]" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-[#173F35]">Fear-Informed Care</p>
                    <p className="text-xs text-[#252C2A]/75 leading-snug mt-0.5">
                      Warm surfaces &amp; unhurried exam blocks
                    </p>
                  </div>
                </div>

                {/* Floating Medical Information Card 2 */}
                <div className="hidden md:block absolute top-8 -right-4 bg-[#C7E8D5] text-[#173F35] rounded-2xl px-4 py-3 shadow-md">
                  <p className="text-xs font-bold tracking-tight">Open 7 Days</p>
                  <p className="text-[11px] text-[#173F35]/80 tabular-nums mt-0.5">
                    Mon–Fri 8am–7pm · Sat–Sun 9am–5pm
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* C. TRUST & EXPERTISE STRIP */}
      <section className="bg-[#FAF7EF] border-b border-[#173F35]/10">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-10 lg:py-12">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-0 lg:divide-x lg:divide-[#173F35]/12">
            {TRUST_PILLARS.map((pillar, idx) => (
              <div key={pillar.id} className={idx === 0 ? 'lg:pr-8' : idx === 3 ? 'lg:pl-8' : 'lg:px-8'}>
                <p className="text-xs font-semibold text-[#173F35]/55 tabular-nums">
                  0{idx + 1} · {pillar.statusTag}
                </p>
                <h2 className="mt-2 text-base font-semibold text-[#173F35]">
                  {pillar.label}
                </h2>
                <p className="mt-1.5 text-sm text-[#252C2A]/75 leading-relaxed">
                  {pillar.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* D. OUR VETERINARY SERVICES (Asymmetric Editorial Bento) */}
      <section id="services" className="bg-[#FAF7EF] py-20 lg:py-28 px-5 sm:px-8">
        <div className="max-w-7xl mx-auto">
          <Reveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 lg:mb-16">
              <div className="max-w-2xl space-y-3">
                <p className="text-xs font-semibold tracking-wider uppercase text-[#173F35]/70">
                  Clinical Disciplines
                </p>
                <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold tracking-tight text-[#173F35] leading-tight">
                  Comprehensive Veterinary Medicine,{' '}
                  <span className="font-serif italic font-normal">Under One Calm Roof.</span>
                </h2>
              </div>
              <Link
                to="/services"
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#173F35] hover:text-[#173F35]/75 transition-colors whitespace-nowrap shrink-0"
              >
                <span>Explore all 8 departments</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </Reveal>

          {/* Varied 12-column editorial bento grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6">
            {VETERINARY_SERVICES.map((service, index) => {
              const spanClass =
                index === 0 || index === 2 || index === 3 || index === 6
                  ? 'lg:col-span-7'
                  : 'lg:col-span-5';

              const surfaceClasses =
                service.surface === 'forest'
                  ? 'bg-[#173F35] text-[#FAF7EF] border border-[#173F35]'
                  : service.surface === 'mint'
                  ? 'bg-[#C7E8D5] text-[#173F35] border border-[#173F35]/10'
                  : 'bg-white text-[#252C2A] border border-[#173F35]/12';

              const iconWrapClasses =
                service.surface === 'forest'
                  ? 'bg-[#FAF7EF]/12 text-[#F2B9A5]'
                  : service.surface === 'mint'
                  ? 'bg-[#173F35] text-[#C7E8D5]'
                  : 'bg-[#C7E8D5]/60 text-[#173F35]';

              const mutedText =
                service.surface === 'forest'
                  ? 'text-[#FAF7EF]/80'
                  : 'text-[#252C2A]/75';

              return (
                <Reveal
                  key={service.slug}
                  delay={Math.min(index * 0.04, 0.2)}
                  className={spanClass}
                >
                  <Link
                    to={`/services/${service.slug}`}
                    className={`group h-full flex flex-col justify-between rounded-3xl p-7 sm:p-8 transition-transform duration-200 hover:-translate-y-1 ${surfaceClasses}`}
                  >
                    <div>
                      <div className="flex items-start justify-between gap-4">
                        <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${iconWrapClasses}`}>
                          <ServiceMedicalIcon iconKey={service.iconKey} className="w-6 h-6" />
                        </div>
                        <span className="text-xs font-semibold tabular-nums opacity-65">
                          {service.number} · {service.category}
                        </span>
                      </div>

                      <h3
                        className={`mt-6 text-xl sm:text-2xl font-semibold tracking-tight ${
                          service.surface === 'forest' ? 'text-[#FAF7EF]' : 'text-[#173F35]'
                        }`}
                      >
                        {service.title}
                      </h3>

                      <p className={`mt-3 text-sm sm:text-[15px] leading-relaxed ${mutedText}`}>
                        {service.shortDescription}
                      </p>
                    </div>

                    <div className="mt-7 pt-5 border-t border-current/12 flex items-center justify-between text-sm font-semibold">
                      <span className="text-xs font-medium opacity-75">
                        {service.duration}
                      </span>
                      <span className="inline-flex items-center gap-1.5 group-hover:translate-x-1 transition-transform duration-150">
                        <span>Learn More</span>
                        <ArrowRight className="w-4 h-4" />
                      </span>
                    </div>
                  </Link>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* E. MEET OUR VETERINARY SPECIALISTS */}
      <section className="bg-white py-20 lg:py-28 px-5 sm:px-8 border-y border-[#173F35]/10">
        <div className="max-w-7xl mx-auto">
          <Reveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
              <div className="max-w-2xl space-y-3">
                <p className="text-xs font-semibold tracking-wider uppercase text-[#173F35]/70">
                  Veterinary Team
                </p>
                <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold tracking-tight text-[#173F35] leading-tight">
                  Expert Care,{' '}
                  <span className="font-serif italic font-normal">Led by Compassion.</span>
                </h2>
                <p className="text-sm sm:text-base text-[#252C2A]/75 leading-relaxed">
                  Our clinical team combines evidence-based internal medicine, surgery, and feline care with unhurried communication.
                </p>
              </div>

              <Link
                to="/veterinarians"
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#173F35] hover:opacity-75 whitespace-nowrap shrink-0"
              >
                <span>Meet all doctors</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10">
            {VETERINARIANS.map((vet, idx) => (
              <Reveal key={vet.slug} delay={idx * 0.06}>
                <article className="group flex flex-col h-full">
                  <Link
                    to={`/veterinarians/${vet.slug}`}
                    className="block rounded-t-[120px] rounded-b-3xl overflow-hidden bg-[#FAF7EF] border border-[#173F35]/10"
                  >
                    <EditorialImage
                      src={vet.portraitUrl}
                      alt={`${vet.name}, ${vet.role}`}
                      aspectClass="aspect-[3/4]"
                      className="group-hover:scale-[1.03] transition-transform duration-500"
                    />
                  </Link>

                  <div className="pt-6 flex-1 flex flex-col justify-between">
                    <div>
                      <p className="text-xs font-medium text-[#173F35]/70">
                        {vet.qualification}
                      </p>
                      <h3 className="mt-1.5 text-2xl font-semibold text-[#173F35] tracking-tight">
                        <Link to={`/veterinarians/${vet.slug}`} className="hover:underline">
                          {vet.name}
                        </Link>
                      </h3>
                      <p className="text-sm font-medium text-[#252C2A]/70 mt-0.5">
                        {vet.role}
                      </p>
                      <p className="mt-3 text-sm text-[#252C2A]/80 leading-relaxed">
                        {vet.practiceFocus}
                      </p>
                      <p className="mt-3 text-xs text-[#252C2A]/60">
                        Focus: {vet.expertise.join(' · ')}
                      </p>
                    </div>

                    <div className="mt-5 pt-4 border-t border-[#173F35]/10 flex items-center justify-between text-xs">
                      <span className="text-[#252C2A]/65">Hours: {vet.consultationDays}</span>
                      <Link
                        to={`/veterinarians/${vet.slug}`}
                        className="font-semibold text-[#173F35] inline-flex items-center gap-1 hover:underline"
                      >
                        <span>Full Profile</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* F. THE CLINIC EXPERIENCE */}
      <section className="bg-[#FAF7EF] py-20 lg:py-28 px-5 sm:px-8">
        <div className="max-w-7xl mx-auto">
          <Reveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
              <div className="max-w-2xl space-y-3">
                <p className="text-xs font-semibold tracking-wider uppercase text-[#173F35]/70">
                  Architectural Healthcare
                </p>
                <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold tracking-tight text-[#173F35] leading-tight">
                  Designed to Calm Nerves &amp;{' '}
                  <span className="font-serif italic font-normal">Elevate Clinical Safety.</span>
                </h2>
              </div>
              <Link
                to="/facilities"
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#173F35] hover:opacity-75 whitespace-nowrap shrink-0"
              >
                <span>Tour our facilities</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </Reveal>

          {/* Asymmetrical editorial grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            {/* Large Primary Facility Card */}
            <div className="lg:col-span-7 flex flex-col justify-between bg-white rounded-3xl overflow-hidden border border-[#173F35]/10">
              <EditorialImage
                src={CLINIC_FACILITIES[0].imageUrl}
                alt={CLINIC_FACILITIES[0].title}
                aspectClass="aspect-[16/9]"
              />
              <div className="p-7 sm:p-8 space-y-3">
                <p className="text-xs font-semibold text-[#173F35]/65">
                  {CLINIC_FACILITIES[0].subtitle}
                </p>
                <h3 className="text-2xl font-semibold text-[#173F35]">
                  {CLINIC_FACILITIES[0].title}
                </h3>
                <p className="text-sm text-[#252C2A]/80 leading-relaxed">
                  {CLINIC_FACILITIES[0].description}
                </p>
              </div>
            </div>

            {/* Right Stacked Facilities */}
            <div className="lg:col-span-5 flex flex-col gap-6">
              {CLINIC_FACILITIES.slice(1).map((space) => (
                <div
                  key={space.id}
                  className="flex-1 bg-white rounded-3xl overflow-hidden border border-[#173F35]/10 flex flex-col"
                >
                  <EditorialImage
                    src={space.imageUrl}
                    alt={space.title}
                    aspectClass="aspect-[16/10]"
                  />
                  <div className="p-6 space-y-2">
                    <p className="text-xs font-semibold text-[#173F35]/65">{space.subtitle}</p>
                    <h3 className="text-lg font-semibold text-[#173F35]">{space.title}</h3>
                    <p className="text-sm text-[#252C2A]/75 leading-relaxed">{space.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* G. WHY PET PARENTS TRUST US */}
      <section className="bg-[#C7E8D5]/35 py-20 lg:py-24 px-5 sm:px-8 border-y border-[#173F35]/10">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-4 space-y-4">
              <p className="text-xs font-semibold tracking-wider uppercase text-[#173F35]/70">
                Clinical Promise
              </p>
              <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-[#173F35] leading-tight">
                Why Pet Parents{' '}
                <span className="font-serif italic font-normal">Trust Us.</span>
              </h2>
              <p className="text-sm sm:text-base text-[#252C2A]/80 leading-relaxed">
                Thoughtful veterinary care balances clinical precision with emotional warmth for both animals and the people who love them.
              </p>
              <div className="pt-2">
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#173F35] underline underline-offset-4"
                >
                  <span>Read our clinical philosophy</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-6">
              {TRUST_REASONS.map((reason) => (
                <div
                  key={reason.title}
                  className="bg-[#FAF7EF] rounded-3xl p-7 border border-[#173F35]/10 space-y-4"
                >
                  <VeterinaryLineIllustration variant={reason.variant} className="w-14 h-14" />
                  <h3 className="text-lg font-semibold text-[#173F35]">{reason.title}</h3>
                  <p className="text-sm text-[#252C2A]/78 leading-relaxed">{reason.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* H. PET HEALTHCARE JOURNEY */}
      <section className="bg-[#FAF7EF] py-20 lg:py-28 px-5 sm:px-8">
        <div className="max-w-7xl mx-auto">
          <Reveal>
            <div className="max-w-2xl space-y-3 mb-14">
              <p className="text-xs font-semibold tracking-wider uppercase text-[#173F35]/70">
                Care Pathway
              </p>
              <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-[#173F35]">
                Your Pet&apos;s Healthcare{' '}
                <span className="font-serif italic font-normal">Journey.</span>
              </h2>
            </div>
          </Reveal>

          <div className="relative grid grid-cols-1 md:grid-cols-5 gap-6 lg:gap-5">
            {/* Desktop connecting hairline track */}
            <div
              aria-hidden="true"
              className="hidden md:block absolute top-7 left-10 right-10 h-px bg-[#173F35]/20"
            />
            {HEALTHCARE_JOURNEY.map((item) => (
              <div key={item.step} className="relative flex flex-col">
                <div className="relative z-10 w-14 h-14 rounded-2xl bg-[#173F35] text-[#FAF7EF] flex items-center justify-center text-sm font-bold tabular-nums mb-5 shadow-sm">
                  {item.step}
                </div>
                <h3 className="text-base font-semibold text-[#173F35]">{item.title}</h3>
                <p className="mt-2 text-sm text-[#252C2A]/75 leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* I. PET PARENT TESTIMONIALS */}
      <section className="bg-white py-20 lg:py-28 px-5 sm:px-8 border-y border-[#173F35]/10">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
            <div className="space-y-2">
              <p className="text-xs font-semibold tracking-wider uppercase text-[#173F35]/70">
                Patient Stories
              </p>
              <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-[#173F35]">
                Voices from{' '}
                <span className="font-serif italic font-normal">Pet Families.</span>
              </h2>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                aria-label="Previous patient story"
                onClick={() =>
                  setActiveStoryIndex((prev) =>
                    prev === 0 ? PATIENT_STORIES.length - 1 : prev - 1
                  )
                }
                className="w-11 h-11 rounded-full border border-[#173F35]/20 flex items-center justify-center text-[#173F35] hover:bg-[#173F35] hover:text-[#FAF7EF] transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                aria-label="Next patient story"
                onClick={() =>
                  setActiveStoryIndex((prev) => (prev + 1) % PATIENT_STORIES.length)
                }
                className="w-11 h-11 rounded-full border border-[#173F35]/20 flex items-center justify-center text-[#173F35] hover:bg-[#173F35] hover:text-[#FAF7EF] transition-colors cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>

          <div className="bg-[#FAF7EF] rounded-3xl overflow-hidden border border-[#173F35]/10 grid grid-cols-1 lg:grid-cols-12 items-stretch">
            <div className="lg:col-span-5">
              <EditorialImage
                src={activeStory.imageUrl}
                alt={`${activeStory.petName} — ${activeStory.speciesAndBreed}`}
                aspectClass="aspect-[4/3] lg:aspect-auto lg:h-full"
              />
            </div>

            <div className="lg:col-span-7 p-8 sm:p-12 flex flex-col justify-between gap-8">
              <div className="space-y-5">
                <p className="text-xs font-medium text-[#173F35]/70">
                  {activeStory.petName} · {activeStory.speciesAndBreed} · {activeStory.careCategory}
                </p>
                <blockquote className="text-xl sm:text-2xl lg:text-[1.65rem] font-serif italic text-[#173F35] leading-snug">
                  &ldquo;{activeStory.quote}&rdquo;
                </blockquote>
              </div>

              <div className="pt-6 border-t border-[#173F35]/12 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <p className="text-sm font-semibold text-[#173F35]">
                    {activeStory.ownerName}
                  </p>
                  <p className="text-xs text-[#252C2A]/60 mt-0.5">
                    {activeStory.verificationNote}
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  {PATIENT_STORIES.map((story, idx) => (
                    <button
                      key={story.id}
                      type="button"
                      aria-label={`View story for ${story.petName}`}
                      onClick={() => setActiveStoryIndex(idx)}
                      className={`h-2 rounded-full transition-all cursor-pointer ${
                        idx === activeStoryIndex
                          ? 'w-7 bg-[#173F35]'
                          : 'w-2 bg-[#173F35]/25 hover:bg-[#173F35]/50'
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* J. PET HEALTH KNOWLEDGE CENTRE */}
      <section className="bg-[#FAF7EF] py-20 lg:py-28 px-5 sm:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div className="space-y-3">
              <p className="text-xs font-semibold tracking-wider uppercase text-[#173F35]/70">
                Pet Health Library
              </p>
              <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-[#173F35]">
                Veterinary Guidance &amp;{' '}
                <span className="font-serif italic font-normal">Knowledge Centre.</span>
              </h2>
            </div>
            <Link
              to="/library"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#173F35] hover:opacity-75 whitespace-nowrap shrink-0"
            >
              <span>Read all articles</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Interactive Filter Bar */}
          <div className="flex flex-wrap items-center gap-2 mb-10">
            {ARTICLE_CATEGORIES.map((category) => {
              const active = selectedArticleCat === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedArticleCat(category)}
                  className={`px-4 py-2 rounded-full text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-[#173F35] text-[#FAF7EF]'
                      : 'bg-white text-[#252C2A] border border-[#173F35]/15 hover:border-[#173F35]/40'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {filteredArticles.map((article) => (
              <article
                key={article.slug}
                className="group bg-white rounded-3xl overflow-hidden border border-[#173F35]/10 flex flex-col justify-between"
              >
                <div>
                  <Link to={`/library/${article.slug}`} className="block overflow-hidden">
                    <EditorialImage
                      src={article.imageUrl}
                      alt={article.title}
                      aspectClass="aspect-[4/3]"
                      className="group-hover:scale-[1.03] transition-transform duration-500"
                    />
                  </Link>
                  <div className="p-6 sm:p-7 space-y-3">
                    <p className="text-xs font-medium text-[#173F35]/65">
                      {article.category} · {article.readTime}
                    </p>
                    <h3 className="text-lg font-semibold text-[#173F35] leading-snug">
                      <Link to={`/library/${article.slug}`} className="hover:underline">
                        {article.title}
                      </Link>
                    </h3>
                    <p className="text-sm text-[#252C2A]/75 leading-relaxed">
                      {article.excerpt}
                    </p>
                  </div>
                </div>
                <div className="px-6 sm:px-7 pb-6 pt-3 border-t border-[#173F35]/10 flex items-center justify-between text-xs text-[#252C2A]/65">
                  <span>{article.authorName}</span>
                  <Link
                    to={`/library/${article.slug}`}
                    className="font-semibold text-[#173F35] inline-flex items-center gap-1"
                  >
                    <span>Read</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* K. APPOINTMENT BOOKING SECTION */}
      <AppointmentSection />

      {/* L. LOCATION & CONTACT */}
      <section className="bg-[#FAF7EF] py-20 lg:py-28 px-5 sm:px-8">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-5 space-y-6">
            <p className="text-xs font-semibold tracking-wider uppercase text-[#173F35]/70">
              Visit Our Hospital
            </p>
            <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-[#173F35] leading-tight">
              Easy to Reach in{' '}
              <span className="font-serif italic font-normal">Portland&apos;s Pearl District.</span>
            </h2>

            <div className="space-y-4 pt-2 text-sm text-[#252C2A]">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-[#173F35] shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-[#173F35]">{CLINIC_INFO.fullName}</p>
                  <p className="text-[#252C2A]/80">
                    {CLINIC_INFO.addressLine1}, {CLINIC_INFO.addressLine2}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Clock className="w-5 h-5 text-[#173F35] shrink-0 mt-0.5" />
                <div className="space-y-1 tabular-nums">
                  {CLINIC_INFO.hours.map((h) => (
                    <p key={h.days}>
                      <span className="font-medium text-[#173F35]">{h.days}:</span>{' '}
                      <span className="text-[#252C2A]/80">{h.time}</span>
                    </p>
                  ))}
                </div>
              </div>

              <div className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-[#173F35] shrink-0" />
                <a
                  href={CLINIC_INFO.phoneHref}
                  className="font-semibold text-[#173F35] hover:underline tabular-nums"
                >
                  {CLINIC_INFO.phoneDisplay}
                </a>
                <span className="text-[#252C2A]/40" aria-hidden="true">·</span>
                <span className="text-xs text-[#252C2A]/75">
                  Urgent triage:{' '}
                  <a href={CLINIC_INFO.emergencyPhoneHref} className="font-semibold text-[#173F35] underline tabular-nums">
                    {CLINIC_INFO.emergencyPhoneDisplay}
                  </a>
                </span>
              </div>

              <div className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-[#173F35] shrink-0" />
                <a
                  href={`mailto:${CLINIC_INFO.email}`}
                  className="text-[#173F35] font-medium hover:underline"
                >
                  {CLINIC_INFO.email}
                </a>
              </div>
            </div>

            <div className="pt-2 flex flex-wrap gap-3">
              <a
                href={CLINIC_INFO.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#C7E8D5] text-[#173F35] text-sm font-semibold hover:bg-[#b5dfc7] transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>WhatsApp Clinic Desk</span>
              </a>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full border border-[#173F35]/20 text-[#173F35] text-sm font-semibold hover:bg-[#173F35]/5 transition-colors"
              >
                <span>Contact Details</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-7">
            <ClinicMap />
          </div>
        </div>
      </section>
    </div>
  );
};
