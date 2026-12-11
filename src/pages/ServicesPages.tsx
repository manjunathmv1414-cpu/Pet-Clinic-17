import React, { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Check, Clock } from 'lucide-react';
import { VETERINARY_SERVICES, type VeterinaryService } from '../data/clinicData';
import { ServiceMedicalIcon } from '../components/MedicalGraphics';
import { AppointmentSection } from '../components/AppointmentSection';

const CATEGORIES: Array<'All' | VeterinaryService['category']> = [
  'All',
  'Preventive & Wellness',
  'Medicine & Diagnostics',
  'Surgery & Urgent Care',
];

export const ServicesPage: React.FC = () => {
  const [filter, setFilter] = useState<'All' | VeterinaryService['category']>('All');

  const items =
    filter === 'All'
      ? VETERINARY_SERVICES
      : VETERINARY_SERVICES.filter((s) => s.category === filter);

  return (
    <div className="pt-28 pb-20">
      <section className="max-w-7xl mx-auto px-5 sm:px-8 pb-12">
        <div className="max-w-3xl space-y-4">
          <p className="text-xs font-semibold tracking-wider uppercase text-[#173F35]/70">
            Veterinary Services
          </p>
          <h1 className="text-4xl sm:text-5xl font-semibold tracking-tight text-[#173F35] leading-[1.08]">
            Evidence-Based Pet Healthcare,{' '}
            <span className="font-serif italic font-normal">Tailored by Life Stage.</span>
          </h1>
          <p className="text-base sm:text-lg text-[#252C2A]/80 leading-relaxed">
            Explore our eight clinical departments spanning preventive wellness, rapid on-site diagnostics, dentistry, surgery, and urgent daytime triage.
          </p>
        </div>

        {/* Interactive Category Tabs */}
        <div className="mt-10 flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => {
            const active = filter === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setFilter(cat)}
                className={`px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'bg-[#173F35] text-[#FAF7EF]'
                    : 'bg-white text-[#252C2A] border border-[#173F35]/15 hover:border-[#173F35]/40'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {items.map((service) => (
            <Link
              key={service.slug}
              to={`/services/${service.slug}`}
              className="group bg-white rounded-3xl p-8 border border-[#173F35]/12 hover:border-[#173F35]/35 transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex items-start justify-between gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-[#C7E8D5]/60 text-[#173F35] flex items-center justify-center">
                    <ServiceMedicalIcon iconKey={service.iconKey} className="w-6 h-6" />
                  </div>
                  <span className="text-xs font-medium text-[#252C2A]/60 tabular-nums">
                    {service.number} · {service.category}
                  </span>
                </div>
                <h2 className="mt-6 text-2xl font-semibold text-[#173F35]">{service.title}</h2>
                <p className="mt-3 text-sm sm:text-base text-[#252C2A]/78 leading-relaxed">
                  {service.fullDescription}
                </p>

                <ul className="mt-5 space-y-2 text-sm text-[#252C2A]/85">
                  {service.clinicalHighlights.map((hl) => (
                    <li key={hl} className="flex items-start gap-2">
                      <Check className="w-4 h-4 text-[#173F35] shrink-0 mt-1" />
                      <span>{hl}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-7 pt-5 border-t border-[#173F35]/10 flex items-center justify-between text-sm font-semibold text-[#173F35]">
                <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#252C2A]/70">
                  <Clock className="w-3.5 h-3.5" />
                  {service.duration}
                </span>
                <span className="inline-flex items-center gap-1.5 group-hover:translate-x-1 transition-transform">
                  <span>View Service Details</span>
                  <ArrowRight className="w-4 h-4" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
};

export const ServiceDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const service = VETERINARY_SERVICES.find((s) => s.slug === slug);

  if (!service) {
    return (
      <div className="pt-32 pb-24 max-w-3xl mx-auto px-5 text-center space-y-6">
        <h1 className="text-3xl font-semibold text-[#173F35]">Service Not Found</h1>
        <p className="text-sm text-[#252C2A]/75">
          The clinical department you requested could not be found. Browse our complete directory of veterinary services below.
        </p>
        <Link
          to="/services"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#173F35] text-[#FAF7EF] text-sm font-semibold"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to All Services</span>
        </Link>
      </div>
    );
  }

  return (
    <div className="pt-28">
      <section className="max-w-7xl mx-auto px-5 sm:px-8 pb-16">
        <Link
          to="/services"
          className="inline-flex items-center gap-2 text-xs font-semibold text-[#173F35]/75 hover:text-[#173F35] mb-8"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>All Veterinary Services</span>
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-7 space-y-6">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-2xl bg-[#C7E8D5] text-[#173F35] flex items-center justify-center">
                <ServiceMedicalIcon iconKey={service.iconKey} className="w-7 h-7" />
              </div>
              <div>
                <p className="text-xs font-semibold text-[#173F35]/65">
                  {service.number} · {service.category}
                </p>
                <p className="text-xs text-[#252C2A]/70 mt-0.5">
                  Typical Visit Duration: {service.duration}
                </p>
              </div>
            </div>

            <h1 className="text-4xl sm:text-5xl font-semibold tracking-tight text-[#173F35] leading-[1.08]">
              {service.title}
            </h1>

            <p className="text-base sm:text-lg text-[#252C2A]/82 leading-relaxed">
              {service.fullDescription}
            </p>

            <div className="pt-4 grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="rounded-3xl bg-white border border-[#173F35]/10 p-6 space-y-4">
                <h2 className="text-base font-semibold text-[#173F35]">What to Expect</h2>
                <ul className="space-y-3 text-sm text-[#252C2A]/80">
                  {service.whatToExpect.map((step) => (
                    <li key={step} className="flex items-start gap-2.5">
                      <Check className="w-4 h-4 text-[#173F35] shrink-0 mt-1" />
                      <span>{step}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-3xl bg-[#C7E8D5]/35 border border-[#173F35]/10 p-6 space-y-4">
                <h2 className="text-base font-semibold text-[#173F35]">How to Prepare</h2>
                <ul className="space-y-3 text-sm text-[#252C2A]/80">
                  {service.preparationTips.map((tip) => (
                    <li key={tip} className="flex items-start gap-2.5">
                      <Check className="w-4 h-4 text-[#173F35] shrink-0 mt-1" />
                      <span>{tip}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <aside className="lg:col-span-5 bg-white rounded-3xl border border-[#173F35]/12 p-8 space-y-6">
            <div>
              <h2 className="text-lg font-semibold text-[#173F35]">Clinical Highlights</h2>
              <ul className="mt-4 space-y-3 text-sm text-[#252C2A]/80">
                {service.clinicalHighlights.map((hl) => (
                  <li key={hl} className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-[#173F35] shrink-0 mt-1" />
                    <span>{hl}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-5 border-t border-[#173F35]/10">
              <h2 className="text-sm font-semibold text-[#173F35] uppercase tracking-wider">
                Diagnostics &amp; Instrumentation
              </h2>
              <ul className="mt-3 space-y-2 text-sm text-[#252C2A]/75">
                {service.equipmentUsed.map((eq) => (
                  <li key={eq}>· {eq}</li>
                ))}
              </ul>
            </div>

            <a
              href="#book-appointment"
              className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[#F2B9A5] text-[#173F35] text-sm font-semibold hover:bg-[#e8a892] transition-colors"
            >
              <span>Book {service.title}</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </aside>
        </div>
      </section>

      <AppointmentSection preselectedService={service.title} />
    </div>
  );
};
