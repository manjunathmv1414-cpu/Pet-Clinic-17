import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, MessageCircle } from 'lucide-react';
import { CLINIC_INFO, VETERINARY_SERVICES } from '../data/clinicData';
import { ClinicCrestMark } from './MedicalGraphics';

export const Footer: React.FC = () => {
  return (
    <footer className="relative bg-[#173F35] text-[#FAF7EF] overflow-hidden pb-20 sm:pb-0">
      {/* Subtle organic arc graphic */}
      <svg
        viewBox="0 0 1200 220"
        fill="none"
        className="pointer-events-none absolute -top-12 right-0 w-[640px] opacity-[0.07]"
        aria-hidden="true"
      >
        <circle cx="960" cy="40" r="240" stroke="#C7E8D5" strokeWidth="1.5" />
        <circle cx="960" cy="40" r="180" stroke="#F2B9A5" strokeWidth="1.2" />
      </svg>

      <div className="relative max-w-7xl mx-auto px-6 sm:px-8 pt-16 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 pb-12 border-b border-[#FAF7EF]/15">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-5">
            <Link to="/" className="inline-flex items-center gap-3 text-[#FAF7EF]">
              <ClinicCrestMark className="w-8 h-8" />
              <span className="text-xl font-bold tracking-tight">
                {CLINIC_INFO.fullName}
              </span>
            </Link>
            <p className="text-sm text-[#FAF7EF]/80 leading-relaxed max-w-sm">
              Modern veterinary medicine guided by calm clinical architecture, on-site diagnostics, and genuine partnership with pet families.
            </p>
            <div className="flex items-center gap-4 pt-1 text-xs font-medium text-[#C7E8D5]">
              <a
                href={CLINIC_INFO.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-[#F2B9A5] transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>WhatsApp Desk</span>
              </a>
              <span aria-hidden="true" className="text-[#FAF7EF]/30">·</span>
              <Link to="/facilities" className="hover:text-[#F2B9A5] transition-colors">
                Hospital Tour
              </Link>
              <span aria-hidden="true" className="text-[#FAF7EF]/30">·</span>
              <Link to="/faq" className="hover:text-[#F2B9A5] transition-colors">
                Patient FAQ
              </Link>
            </div>
          </div>

          {/* Quick Navigation */}
          <div className="lg:col-span-2 space-y-4">
            <h2 className="text-xs font-semibold tracking-wider uppercase text-[#C7E8D5]">
              Hospital
            </h2>
            <ul className="space-y-2.5 text-sm text-[#FAF7EF]/80">
              <li><Link to="/about" className="hover:text-[#F2B9A5] transition-colors">About Our Clinic</Link></li>
              <li><Link to="/veterinarians" className="hover:text-[#F2B9A5] transition-colors">Our Veterinarians</Link></li>
              <li><Link to="/facilities" className="hover:text-[#F2B9A5] transition-colors">Clinic Facilities</Link></li>
              <li><Link to="/library" className="hover:text-[#F2B9A5] transition-colors">Pet Health Library</Link></li>
              <li><Link to="/faq" className="hover:text-[#F2B9A5] transition-colors">FAQs</Link></li>
              <li><Link to="/book" className="hover:text-[#F2B9A5] transition-colors">Book Appointment</Link></li>
            </ul>
          </div>

          {/* Veterinary Services */}
          <div className="lg:col-span-3 space-y-4">
            <h2 className="text-xs font-semibold tracking-wider uppercase text-[#C7E8D5]">
              Clinical Services
            </h2>
            <ul className="space-y-2.5 text-sm text-[#FAF7EF]/80">
              {VETERINARY_SERVICES.slice(0, 6).map((service) => (
                <li key={service.slug}>
                  <Link
                    to={`/services/${service.slug}`}
                    className="hover:text-[#F2B9A5] transition-colors"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
              <li>
                <Link to="/services" className="text-[#F2B9A5] font-medium hover:underline">
                  View all 8 services →
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact & Hours */}
          <div className="lg:col-span-3 space-y-4">
            <h2 className="text-xs font-semibold tracking-wider uppercase text-[#C7E8D5]">
              Visit &amp; Hours
            </h2>
            <div className="space-y-3 text-sm text-[#FAF7EF]/85">
              <p className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#F2B9A5] shrink-0 mt-0.5" />
                <span>
                  {CLINIC_INFO.addressLine1}
                  <br />
                  {CLINIC_INFO.addressLine2}
                </span>
              </p>
              <p className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#F2B9A5] shrink-0" />
                <a href={CLINIC_INFO.phoneHref} className="hover:text-[#F2B9A5] transition-colors tabular-nums">
                  {CLINIC_INFO.phoneDisplay}
                </a>
              </p>
              <p className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#F2B9A5] shrink-0" />
                <a href={`mailto:${CLINIC_INFO.email}`} className="hover:text-[#F2B9A5] transition-colors">
                  {CLINIC_INFO.email}
                </a>
              </p>
            </div>
            <div className="pt-2 space-y-1 text-xs text-[#FAF7EF]/70 tabular-nums">
              {CLINIC_INFO.hours.map((h) => (
                <div key={h.days} className="flex justify-between gap-4">
                  <span>{h.days}</span>
                  <span className="text-[#FAF7EF]/90">{h.time}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Legal Row */}
        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#FAF7EF]/65">
          <p>
            © {new Date().getFullYear()} {CLINIC_INFO.fullName}. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-5">
            <Link to="/privacy" className="hover:text-[#FAF7EF] transition-colors">
              Privacy Policy
            </Link>
            <Link to="/terms" className="hover:text-[#FAF7EF] transition-colors">
              Terms &amp; Conditions
            </Link>
            <Link to="/contact" className="hover:text-[#FAF7EF] transition-colors">
              Contact Us
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
