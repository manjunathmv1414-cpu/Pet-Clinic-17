import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';
import { CLINIC_FACILITIES } from '../data/clinicData';
import { EditorialImage } from '../components/MedicalGraphics';

export const FacilitiesPage: React.FC = () => {
  return (
    <div className="pt-28 pb-24">
      <section className="max-w-7xl mx-auto px-5 sm:px-8 pb-16">
        <div className="max-w-3xl space-y-4">
          <p className="text-xs font-semibold tracking-wider uppercase text-[#173F35]/70">
            Clinic Facilities
          </p>
          <h1 className="text-4xl sm:text-5xl font-semibold tracking-tight text-[#173F35] leading-[1.08]">
            Modern Medical Architecture,{' '}
            <span className="font-serif italic font-normal">Built Around Pet Calm.</span>
          </h1>
          <p className="text-base sm:text-lg text-[#252C2A]/80 leading-relaxed">
            Every room at Alder &amp; Grove is engineered for clinical sterility, acoustic quiet, and gentle sensory comfort—from our species-separated waiting alcoves to our glass-enclosed surgical theatre.
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-5 sm:px-8 space-y-14">
        {CLINIC_FACILITIES.map((space, idx) => (
          <div
            key={space.id}
            className="bg-white rounded-3xl overflow-hidden border border-[#173F35]/12 grid grid-cols-1 lg:grid-cols-12 items-stretch"
          >
            <div className={`lg:col-span-6 ${idx % 2 === 1 ? 'lg:order-2' : ''}`}>
              <EditorialImage
                src={space.imageUrl}
                alt={space.title}
                aspectClass="aspect-[16/10] lg:aspect-auto lg:h-full"
              />
            </div>

            <div className="lg:col-span-6 p-8 sm:p-12 flex flex-col justify-center space-y-5">
              <p className="text-xs font-semibold text-[#173F35]/65">{space.subtitle}</p>
              <h2 className="text-2xl sm:text-3xl font-semibold text-[#173F35]">{space.title}</h2>
              <p className="text-sm sm:text-base text-[#252C2A]/80 leading-relaxed">
                {space.description}
              </p>

              <ul className="space-y-2.5 pt-2 text-sm text-[#252C2A]/85">
                {space.features.map((feat) => (
                  <li key={feat} className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-[#173F35] shrink-0 mt-1" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </section>

      <section className="max-w-7xl mx-auto px-5 sm:px-8 pt-16 text-center">
        <div className="bg-[#C7E8D5]/45 rounded-3xl p-10 sm:p-14 border border-[#173F35]/10 space-y-5">
          <h2 className="text-2xl sm:text-3xl font-semibold text-[#173F35]">
            Want to Visit Before Your First Exam?
          </h2>
          <p className="text-sm sm:text-base text-[#252C2A]/80 max-w-xl mx-auto">
            We welcome "happy-visit" drop-ins for shy dogs so they can sniff our reception lounge, meet a nurse, and earn treats without any exam pressure.
          </p>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#173F35] text-[#FAF7EF] text-sm font-semibold hover:bg-[#1e5043] transition-colors"
          >
            <span>Arrange a Happy Visit</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  );
};
