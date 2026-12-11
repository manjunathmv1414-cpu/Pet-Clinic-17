import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Phone, Calendar } from 'lucide-react';
import { CLINIC_INFO } from '../data/clinicData';
import { ClinicCrestMark } from './MedicalGraphics';

const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'About Us', to: '/about' },
  { label: 'Our Services', to: '/services' },
  { label: 'Our Veterinarians', to: '/veterinarians' },
  { label: 'Pet Health Library', to: '/library' },
  { label: 'Contact', to: '/contact' },
];

export const Navbar: React.FC = () => {
  const { pathname } = useLocation();
  const isHome = pathname === '/';
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  const useTransparentDarkHeroStyle = isHome && !scrolled && !mobileOpen;

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-40 transition-colors duration-200 ${
          useTransparentDarkHeroStyle
            ? 'bg-transparent text-[#FAF7EF]'
            : 'bg-[#FAF7EF]/95 backdrop-blur-md text-[#173F35] border-b border-[#173F35]/10'
        }`}
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8 h-[72px] flex items-center justify-between gap-6">
          {/* Zone 1: Single-line Brand Wordmark */}
          <Link
            to="/"
            className="flex items-center gap-2.5 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F2B9A5] rounded-sm"
          >
            <ClinicCrestMark className="w-7 h-7 shrink-0" />
            <span className="text-lg sm:text-xl font-bold tracking-tight">
              {CLINIC_INFO.brandName}
            </span>
          </Link>

          {/* Zone 2: Clean Typography Nav Links */}
          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-6 xl:gap-7 text-sm font-medium"
          >
            {NAV_LINKS.map((item) => {
              const active =
                item.to === '/'
                  ? pathname === '/'
                  : pathname.startsWith(item.to);
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  className={`relative py-1 whitespace-nowrap shrink-0 transition-opacity duration-150 hover:opacity-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F2B9A5] rounded-sm ${
                    active
                      ? 'opacity-100 font-semibold underline decoration-[#F2B9A5] decoration-2 underline-offset-8'
                      : useTransparentDarkHeroStyle
                      ? 'text-[#FAF7EF]/85 hover:text-[#FAF7EF]'
                      : 'text-[#252C2A]/80 hover:text-[#173F35]'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Zone 3: Single Primary Action */}
          <div className="flex items-center gap-3 shrink-0">
            <Link
              to="/book"
              className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 rounded-full text-sm font-semibold bg-[#F2B9A5] text-[#173F35] hover:bg-[#e8a892] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#173F35]"
            >
              Book Appointment
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg border border-current/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F2B9A5]"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu Drawer */}
        {mobileOpen && (
          <div className="lg:hidden bg-[#FAF7EF] text-[#173F35] border-t border-[#173F35]/10 px-6 py-6 shadow-lg">
            <nav aria-label="Mobile Navigation" className="flex flex-col space-y-1">
              {NAV_LINKS.map((item) => {
                const active =
                  item.to === '/'
                    ? pathname === '/'
                    : pathname.startsWith(item.to);
                return (
                  <Link
                    key={item.to}
                    to={item.to}
                    className={`py-3 px-2 text-base font-medium rounded-lg transition-colors ${
                      active
                        ? 'bg-[#C7E8D5]/55 text-[#173F35] font-semibold'
                        : 'text-[#252C2A] hover:bg-[#173F35]/5'
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
              <div className="pt-4 border-t border-[#173F35]/10 flex flex-col gap-3">
                <Link
                  to="/book"
                  className="w-full py-3.5 px-5 rounded-full text-center text-sm font-semibold bg-[#F2B9A5] text-[#173F35]"
                >
                  Book Appointment
                </Link>
                <a
                  href={CLINIC_INFO.phoneHref}
                  className="w-full py-3 px-5 rounded-full text-center text-sm font-medium border border-[#173F35]/20 text-[#173F35]"
                >
                  Call {CLINIC_INFO.phoneDisplay}
                </a>
              </div>
            </nav>
          </div>
        )}
      </header>

      {/* Slim Sticky Mobile Appointment Bar (<= 56px height, well under 15% mobile viewport cap) */}
      <div className="sm:hidden fixed bottom-0 inset-x-0 z-30 bg-[#173F35] text-[#FAF7EF] border-t border-[#FAF7EF]/15 px-4 h-14 flex items-center justify-between gap-3">
        <a
          href={CLINIC_INFO.phoneHref}
          className="inline-flex items-center gap-2 text-xs font-medium text-[#FAF7EF]/90 py-2 px-2 shrink-0"
        >
          <Phone className="w-4 h-4 text-[#C7E8D5]" />
          <span>Call Clinic</span>
        </a>
        <Link
          to="/book"
          className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-full bg-[#F2B9A5] text-[#173F35] text-xs font-semibold whitespace-nowrap shrink-0"
        >
          <Calendar className="w-3.5 h-3.5" />
          <span>Book Appointment</span>
        </Link>
      </div>
    </>
  );
};
