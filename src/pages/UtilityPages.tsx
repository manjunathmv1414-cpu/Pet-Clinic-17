import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  MessageCircle,
  ChevronDown,
  CheckCircle2,
  ArrowRight,
  AlertCircle,
} from 'lucide-react';
import { CLINIC_INFO, CLINIC_FAQS } from '../data/clinicData';
import { AppointmentSection } from '../components/AppointmentSection';
import { ClinicMap } from '../components/ClinicMap';

export const BookAppointmentPage: React.FC = () => {
  return (
    <div className="pt-[72px]">
      <AppointmentSection compactHeader />
    </div>
  );
};

export const ContactPage: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState('General Inquiry');
  const [note, setNote] = useState('');
  const [error, setError] = useState('');
  const [sent, setSent] = useState(false);

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()) || !note.trim()) {
      setError('Please complete your name, valid email address, and message.');
      return;
    }
    setError('');
    setSent(true);
  };

  return (
    <div className="pt-28 pb-24">
      <section className="max-w-7xl mx-auto px-5 sm:px-8 pb-14">
        <div className="max-w-3xl space-y-4">
          <p className="text-xs font-semibold tracking-wider uppercase text-[#173F35]/70">
            Contact Us
          </p>
          <h1 className="text-4xl sm:text-5xl font-semibold tracking-tight text-[#173F35] leading-[1.08]">
            Speak With Our{' '}
            <span className="font-serif italic font-normal">Veterinary Care Desk.</span>
          </h1>
          <p className="text-base sm:text-lg text-[#252C2A]/80 leading-relaxed">
            Reach our reception and triage nurses by phone, WhatsApp, or message. For urgent pet symptoms, please call our urgent triage line immediately.
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
        {/* Left Details */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-white rounded-3xl p-8 border border-[#173F35]/12 space-y-5 text-sm">
            <div className="flex items-start gap-3">
              <MapPin className="w-5 h-5 text-[#173F35] shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold text-[#173F35]">Hospital Address</p>
                <p className="text-[#252C2A]/80 mt-0.5">
                  {CLINIC_INFO.addressLine1}
                  <br />
                  {CLINIC_INFO.addressLine2}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Phone className="w-5 h-5 text-[#173F35] shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold text-[#173F35]">Main Reception &amp; Urgent Triage</p>
                <p className="text-[#252C2A]/80 mt-0.5 tabular-nums">
                  Reception:{' '}
                  <a href={CLINIC_INFO.phoneHref} className="font-semibold text-[#173F35] underline">
                    {CLINIC_INFO.phoneDisplay}
                  </a>
                </p>
                <p className="text-[#252C2A]/80 tabular-nums">
                  Urgent Triage:{' '}
                  <a href={CLINIC_INFO.emergencyPhoneHref} className="font-semibold text-[#173F35] underline">
                    {CLINIC_INFO.emergencyPhoneDisplay}
                  </a>
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Mail className="w-5 h-5 text-[#173F35] shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold text-[#173F35]">Email</p>
                <a href={`mailto:${CLINIC_INFO.email}`} className="text-[#173F35] underline mt-0.5 block">
                  {CLINIC_INFO.email}
                </a>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Clock className="w-5 h-5 text-[#173F35] shrink-0 mt-0.5" />
              <div className="space-y-1 tabular-nums">
                <p className="font-semibold text-[#173F35]">Opening Hours</p>
                {CLINIC_INFO.hours.map((h) => (
                  <p key={h.days} className="text-[#252C2A]/80">
                    {h.days}: {h.time}
                  </p>
                ))}
              </div>
            </div>

            <div className="pt-3">
              <a
                href={CLINIC_INFO.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-[#C7E8D5] text-[#173F35] font-semibold hover:bg-[#b5dfc7] transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Message on WhatsApp</span>
              </a>
            </div>
          </div>

          <div className="bg-[#173F35] text-[#FAF7EF] rounded-3xl p-7 space-y-2">
            <h2 className="text-base font-semibold text-[#F2B9A5]">Emergency Guidance</h2>
            <p className="text-sm text-[#FAF7EF]/85 leading-relaxed">{CLINIC_INFO.emergencyNote}</p>
          </div>
        </div>

        {/* Right Form & Map */}
        <div className="lg:col-span-7 space-y-8">
          <div className="bg-white rounded-3xl p-8 border border-[#173F35]/12">
            {sent ? (
              <div className="py-6 space-y-4" role="status">
                <CheckCircle2 className="w-10 h-10 text-[#173F35]" />
                <h2 className="text-2xl font-semibold text-[#173F35]">Message Sent</h2>
                <p className="text-sm text-[#252C2A]/80">
                  Thank you, {name}. Our client care team will reply to {email} shortly.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSent(false);
                    setName('');
                    setEmail('');
                    setNote('');
                  }}
                  className="px-5 py-2.5 rounded-full bg-[#173F35] text-[#FAF7EF] text-xs font-semibold cursor-pointer"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleContactSubmit} noValidate className="space-y-4">
                <h2 className="text-xl font-semibold text-[#173F35]">Send a Quick Inquiry</h2>
                {error && (
                  <p className="text-xs text-red-700 flex items-center gap-1.5">
                    <AlertCircle className="w-4 h-4" />
                    {error}
                  </p>
                )}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="c-name" className="block text-xs font-semibold text-[#173F35] mb-1">
                      Your Name *
                    </label>
                    <input
                      id="c-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full rounded-xl bg-[#FAF7EF] border border-[#173F35]/20 px-4 py-2.5 text-sm"
                    />
                  </div>
                  <div>
                    <label htmlFor="c-email" className="block text-xs font-semibold text-[#173F35] mb-1">
                      Email *
                    </label>
                    <input
                      id="c-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full rounded-xl bg-[#FAF7EF] border border-[#173F35]/20 px-4 py-2.5 text-sm"
                    />
                  </div>
                </div>
                <div>
                  <label htmlFor="c-topic" className="block text-xs font-semibold text-[#173F35] mb-1">
                    Topic
                  </label>
                  <select
                    id="c-topic"
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                    className="w-full rounded-xl bg-[#FAF7EF] border border-[#173F35]/20 px-4 py-2.5 text-sm"
                  >
                    <option value="General Inquiry">General Inquiry</option>
                    <option value="Medical Records Transfer">Medical Records Transfer</option>
                    <option value="Surgical or Dental Estimate">Surgical or Dental Estimate</option>
                    <option value="Prescription Refill">Prescription Refill</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="c-note" className="block text-xs font-semibold text-[#173F35] mb-1">
                    Message *
                  </label>
                  <textarea
                    id="c-note"
                    rows={3}
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                    className="w-full rounded-xl bg-[#FAF7EF] border border-[#173F35]/20 px-4 py-2.5 text-sm"
                  />
                </div>
                <button
                  type="submit"
                  className="px-6 py-3 rounded-full bg-[#F2B9A5] text-[#173F35] text-sm font-semibold hover:bg-[#e8a892] transition-colors cursor-pointer"
                >
                  Send Inquiry
                </button>
              </form>
            )}
          </div>

          <ClinicMap heightClass="h-[360px]" />
        </div>
      </section>
    </div>
  );
};

export const FaqPage: React.FC = () => {
  const [openId, setOpenId] = useState<string>(CLINIC_FAQS[0].id);

  return (
    <div className="pt-28 pb-24">
      <section className="max-w-4xl mx-auto px-5 sm:px-8">
        <div className="space-y-4 mb-12">
          <p className="text-xs font-semibold tracking-wider uppercase text-[#173F35]/70">
            Patient Information
          </p>
          <h1 className="text-4xl sm:text-5xl font-semibold tracking-tight text-[#173F35]">
            Frequently Asked{' '}
            <span className="font-serif italic font-normal">Questions.</span>
          </h1>
          <p className="text-base text-[#252C2A]/80">
            Clear answers about preparing for appointments, diagnostics, surgical monitoring, and urgent care.
          </p>
        </div>

        <div className="space-y-4">
          {CLINIC_FAQS.map((faq) => {
            const isOpen = openId === faq.id;
            return (
              <div
                key={faq.id}
                className="bg-white rounded-2xl border border-[#173F35]/12 overflow-hidden"
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenId(isOpen ? '' : faq.id)}
                  className="w-full px-6 py-5 text-left flex items-center justify-between gap-4 cursor-pointer"
                >
                  <div>
                    <span className="block text-xs font-medium text-[#173F35]/60 mb-1">
                      {faq.group}
                    </span>
                    <span className="text-base sm:text-lg font-semibold text-[#173F35]">
                      {faq.question}
                    </span>
                  </div>
                  <ChevronDown
                    className={`w-5 h-5 text-[#173F35] shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-6 pb-6 pt-1 text-sm sm:text-base text-[#252C2A]/80 leading-relaxed border-t border-[#173F35]/8">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div className="mt-12 text-center">
          <Link
            to="/book"
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#F2B9A5] text-[#173F35] text-sm font-semibold"
          >
            <span>Book a Consultation</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  );
};

export const PrivacyPage: React.FC = () => (
  <div className="pt-28 pb-24 max-w-3xl mx-auto px-5 sm:px-8 space-y-6">
    <p className="text-xs font-semibold tracking-wider uppercase text-[#173F35]/70">Legal Notice</p>
    <h1 className="text-4xl font-semibold text-[#173F35]">Privacy Policy</h1>
    <p className="text-sm text-[#252C2A]/70">Last updated: November 2026</p>

    <div className="space-y-5 text-sm sm:text-base text-[#252C2A]/85 leading-relaxed">
      <p>
        {CLINIC_INFO.fullName} respects the privacy of every pet parent and visitor. Information submitted through our appointment request and contact forms—including your name, contact details, and your pet&apos;s health notes—is used solely to coordinate veterinary scheduling and clinical communication.
      </p>
      <h2 className="text-xl font-semibold text-[#173F35] pt-2">
        Interactive Map Services (Google Maps)
      </h2>
      <p>
        Our location and contact sections integrate Google Maps to display hospital directions. Use of integrated Google Maps features is subject to the{' '}
        <a
          href="https://policies.google.com/privacy?utm_campaign=gmp_mcp_codeassist_v1_aistudio"
          target="_blank"
          rel="noopener noreferrer"
          className="text-[#173F35] underline font-medium"
        >
          Google Privacy Policy
        </a>{' '}
        and{' '}
        <a
          href="https://maps.google.com/help/terms_maps/?utm_campaign=gmp_mcp_codeassist_v1_aistudio"
          target="_blank"
          rel="noopener noreferrer"
          className="text-[#173F35] underline font-medium"
        >
          Google Maps End User Additional Terms of Service
        </a>
        .
      </p>
      <h2 className="text-xl font-semibold text-[#173F35] pt-2">Contact for Data Inquiries</h2>
      <p>
        To update or remove inquiry details, email{' '}
        <a href={`mailto:${CLINIC_INFO.email}`} className="text-[#173F35] underline">
          {CLINIC_INFO.email}
        </a>{' '}
        or call {CLINIC_INFO.phoneDisplay}.
      </p>
    </div>
  </div>
);

export const TermsPage: React.FC = () => (
  <div className="pt-28 pb-24 max-w-3xl mx-auto px-5 sm:px-8 space-y-6">
    <p className="text-xs font-semibold tracking-wider uppercase text-[#173F35]/70">Legal Notice</p>
    <h1 className="text-4xl font-semibold text-[#173F35]">Terms &amp; Conditions</h1>
    <p className="text-sm text-[#252C2A]/70">Last updated: November 2026</p>

    <div className="space-y-5 text-sm sm:text-base text-[#252C2A]/85 leading-relaxed">
      <p>
        Educational resources in our Pet Health Library are provided for general pet parent awareness and do not substitute for an in-person veterinary physical examination or emergency triage.
      </p>
      <h2 className="text-xl font-semibold text-[#173F35] pt-2">Appointment Scheduling</h2>
      <p>
        Online appointment submissions serve as scheduling requests until confirmed by our hospital coordinator. If your pet exhibits acute respiratory distress, collapse, seizures, or suspected poisoning, please call {CLINIC_INFO.emergencyPhoneDisplay} immediately rather than waiting for online confirmation.
      </p>
      <h2 className="text-xl font-semibold text-[#173F35] pt-2">Map Features</h2>
      <p>
        Interactive clinic mapping is powered by Google Maps Platform and governed by the{' '}
        <a
          href="https://maps.google.com/help/terms_maps/?utm_campaign=gmp_mcp_codeassist_v1_aistudio"
          target="_blank"
          rel="noopener noreferrer"
          className="text-[#173F35] underline font-medium"
        >
          Google Maps/Google Earth Additional Terms of Service
        </a>
        .
      </p>
    </div>
  </div>
);

export const NotFoundPage: React.FC = () => (
  <div className="pt-36 pb-28 px-5 sm:px-8 text-center max-w-2xl mx-auto space-y-6">
    <p className="text-xs font-semibold tracking-wider uppercase text-[#173F35]/65 tabular-nums">
      404 · Page Not Found
    </p>
    <h1 className="text-4xl sm:text-5xl font-semibold tracking-tight text-[#173F35]">
      We Couldn&apos;t Find{' '}
      <span className="font-serif italic font-normal">That Page.</span>
    </h1>
    <p className="text-base text-[#252C2A]/78 leading-relaxed">
      The page may have moved, or the address may be mistyped. Return to our homepage or explore our clinical services and booking desk.
    </p>
    <div className="flex flex-wrap justify-center gap-4 pt-2">
      <Link
        to="/"
        className="px-7 py-3.5 rounded-full bg-[#173F35] text-[#FAF7EF] text-sm font-semibold hover:bg-[#1e5043] transition-colors"
      >
        Return Home
      </Link>
      <Link
        to="/book"
        className="px-7 py-3.5 rounded-full bg-[#F2B9A5] text-[#173F35] text-sm font-semibold hover:bg-[#e8a892] transition-colors"
      >
        Book Appointment
      </Link>
    </div>
  </div>
);
