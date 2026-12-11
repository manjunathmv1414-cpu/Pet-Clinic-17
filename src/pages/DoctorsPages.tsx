import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Calendar, GraduationCap } from 'lucide-react';
import { VETERINARIANS } from '../data/clinicData';
import { EditorialImage } from '../components/MedicalGraphics';
import { AppointmentSection } from '../components/AppointmentSection';

export const DoctorsPage: React.FC = () => {
  return (
    <div className="pt-28 pb-24">
      <section className="max-w-7xl mx-auto px-5 sm:px-8 pb-14">
        <div className="max-w-3xl space-y-4">
          <p className="text-xs font-semibold tracking-wider uppercase text-[#173F35]/70">
            Our Veterinary Doctors
          </p>
          <h1 className="text-4xl sm:text-5xl font-semibold tracking-tight text-[#173F35] leading-[1.08]">
            Expert Care,{' '}
            <span className="font-serif italic font-normal">Led by Compassion.</span>
          </h1>
          <p className="text-base sm:text-lg text-[#252C2A]/80 leading-relaxed">
            Meet the licensed veterinary physicians guiding diagnostics, internal medicine, soft-tissue surgery, and feline care at Alder &amp; Grove.
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-1 md:grid-cols-3 gap-10">
        {VETERINARIANS.map((vet) => (
          <article
            key={vet.slug}
            className="bg-white rounded-3xl overflow-hidden border border-[#173F35]/12 flex flex-col justify-between"
          >
            <div>
              <Link to={`/veterinarians/${vet.slug}`} className="block overflow-hidden">
                <EditorialImage
                  src={vet.portraitUrl}
                  alt={`${vet.name} — ${vet.role}`}
                  aspectClass="aspect-[3/4]"
                />
              </Link>
              <div className="p-7 space-y-3">
                <p className="text-xs font-medium text-[#173F35]/70">{vet.qualification}</p>
                <h2 className="text-2xl font-semibold text-[#173F35]">
                  <Link to={`/veterinarians/${vet.slug}`} className="hover:underline">
                    {vet.name}
                  </Link>
                </h2>
                <p className="text-sm font-medium text-[#252C2A]/70">{vet.role}</p>
                <p className="text-sm text-[#252C2A]/80 leading-relaxed">{vet.bio}</p>
                <p className="text-xs text-[#252C2A]/60 pt-1">
                  {vet.expertise.join(' · ')}
                </p>
              </div>
            </div>

            <div className="px-7 pb-7 pt-4 border-t border-[#173F35]/10 flex items-center justify-between text-xs">
              <span className="text-[#252C2A]/70">{vet.consultationDays}</span>
              <Link
                to={`/veterinarians/${vet.slug}`}
                className="font-semibold text-[#173F35] inline-flex items-center gap-1 hover:underline"
              >
                <span>View Profile</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </article>
        ))}
      </section>
    </div>
  );
};

export const DoctorDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const vet = VETERINARIANS.find((v) => v.slug === slug);

  if (!vet) {
    return (
      <div className="pt-32 pb-24 max-w-3xl mx-auto px-5 text-center space-y-6">
        <h1 className="text-3xl font-semibold text-[#173F35]">Doctor Profile Not Found</h1>
        <Link
          to="/veterinarians"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#173F35] text-[#FAF7EF] text-sm font-semibold"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>View All Veterinarians</span>
        </Link>
      </div>
    );
  }

  return (
    <div className="pt-28">
      <section className="max-w-7xl mx-auto px-5 sm:px-8 pb-20">
        <Link
          to="/veterinarians"
          className="inline-flex items-center gap-2 text-xs font-semibold text-[#173F35]/75 hover:text-[#173F35] mb-8"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Our Veterinarians</span>
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5">
            <div className="rounded-t-[140px] rounded-b-3xl overflow-hidden border border-[#173F35]/12 bg-white">
              <EditorialImage
                src={vet.portraitUrl}
                alt={`${vet.name}, ${vet.qualification}`}
                aspectClass="aspect-[3/4]"
                priority
              />
            </div>
          </div>

          <div className="lg:col-span-7 space-y-7">
            <div>
              <p className="text-xs font-semibold text-[#173F35]/70">{vet.qualification}</p>
              <h1 className="mt-2 text-4xl sm:text-5xl font-semibold tracking-tight text-[#173F35]">
                {vet.name}
              </h1>
              <p className="mt-1 text-base font-medium text-[#252C2A]/75">{vet.role}</p>
            </div>

            <p className="text-base sm:text-lg text-[#252C2A]/82 leading-relaxed">{vet.bio}</p>

            <blockquote className="rounded-3xl bg-[#C7E8D5]/40 border border-[#173F35]/10 p-7">
              <p className="font-serif italic text-xl text-[#173F35] leading-snug">
                &ldquo;{vet.clinicalApproach}&rdquo;
              </p>
            </blockquote>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="bg-white rounded-3xl p-6 border border-[#173F35]/10 space-y-3">
                <div className="flex items-center gap-2 text-[#173F35] font-semibold text-sm">
                  <GraduationCap className="w-4 h-4" />
                  <span>Education &amp; Training</span>
                </div>
                <ul className="space-y-2 text-sm text-[#252C2A]/80">
                  {vet.education.map((edu) => (
                    <li key={edu}>· {edu}</li>
                  ))}
                </ul>
              </div>

              <div className="bg-white rounded-3xl p-6 border border-[#173F35]/10 space-y-3">
                <div className="flex items-center gap-2 text-[#173F35] font-semibold text-sm">
                  <Calendar className="w-4 h-4" />
                  <span>Clinic Schedule &amp; Focus</span>
                </div>
                <p className="text-sm text-[#252C2A]/80">
                  <strong>Consultations:</strong> {vet.consultationDays}
                </p>
                <p className="text-sm text-[#252C2A]/80">
                  <strong>Specialties:</strong> {vet.expertise.join(', ')}
                </p>
                <p className="text-xs text-[#252C2A]/55 pt-1">{vet.experienceNote}</p>
              </div>
            </div>

            <a
              href="#book-appointment"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#F2B9A5] text-[#173F35] text-sm font-semibold hover:bg-[#e8a892] transition-colors"
            >
              <span>Book Consultation with {vet.name}</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>

      <AppointmentSection preselectedDoctor={vet.name} />
    </div>
  );
};
