import React, { useState } from 'react';
import {
  Stethoscope,
  Syringe,
  HeartPulse,
  Microscope,
  Sparkles,
  Apple,
  ShieldAlert,
  Droplets,
} from 'lucide-react';
import type { VeterinaryService } from '../data/clinicData';

interface EditorialImageProps {
  src: string;
  alt: string;
  className?: string;
  aspectClass?: string;
  priority?: boolean;
}

export const EditorialImage: React.FC<EditorialImageProps> = ({
  src,
  alt,
  className = '',
  aspectClass = 'aspect-[4/3]',
  priority = false,
}) => {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`relative overflow-hidden bg-gradient-to-br from-[#173F35] via-[#215246] to-[#2B6355] flex flex-col items-center justify-center p-6 text-center text-[#FAF7EF] ${aspectClass} ${className}`}
      >
        <Stethoscope className="w-8 h-8 text-[#C7E8D5] mb-3 opacity-80" strokeWidth={1.5} />
        <p className="text-sm font-medium text-[#FAF7EF]/90 max-w-xs">{alt}</p>
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-[#E9E4D8] ${aspectClass} ${className}`}>
      <img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        loading={priority ? 'eager' : 'lazy'}
        decoding={priority ? 'sync' : 'async'}
        onError={() => setHasError(true)}
        className="w-full h-full object-cover transition-transform duration-500 ease-out"
      />
    </div>
  );
};

export const ServiceMedicalIcon: React.FC<{
  iconKey: VeterinaryService['iconKey'];
  className?: string;
}> = ({ iconKey, className = 'w-6 h-6' }) => {
  switch (iconKey) {
    case 'consultation':
      return <Stethoscope className={className} strokeWidth={1.6} />;
    case 'vaccination':
      return <Syringe className={className} strokeWidth={1.6} />;
    case 'surgery':
      return <HeartPulse className={className} strokeWidth={1.6} />;
    case 'diagnostics':
      return <Microscope className={className} strokeWidth={1.6} />;
    case 'dental':
      return <Sparkles className={className} strokeWidth={1.6} />;
    case 'nutrition':
      return <Apple className={className} strokeWidth={1.6} />;
    case 'emergency':
      return <ShieldAlert className={className} strokeWidth={1.6} />;
    case 'grooming':
      return <Droplets className={className} strokeWidth={1.6} />;
  }
};

/**
 * Subtle architectural botanical & paw-inspired medical seal ornament.
 * Clean geometric line-art tailored to veterinary healthcare branding.
 */
export const ClinicCrestMark: React.FC<{ className?: string }> = ({ className = 'w-7 h-7' }) => (
  <svg
    viewBox="0 0 36 36"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <rect x="2" y="2" width="32" height="32" rx="16" stroke="currentColor" strokeWidth="1.5" />
    <path
      d="M18 9.5V26.5M9.5 18H26.5"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
    />
    <circle cx="13.2" cy="13.2" r="1.6" fill="#F2B9A5" />
    <circle cx="22.8" cy="13.2" r="1.6" fill="#F2B9A5" />
    <circle cx="13.2" cy="22.8" r="1.6" fill="#C7E8D5" />
    <circle cx="22.8" cy="22.8" r="1.6" fill="#C7E8D5" />
  </svg>
);

/**
 * Custom editorial medical line illustration for diagnostic & preventive trust cards.
 */
export const VeterinaryLineIllustration: React.FC<{
  variant: 'stethoscope' | 'care-plan' | 'microscope' | 'compassion';
  className?: string;
}> = ({ variant, className = 'w-12 h-12' }) => {
  if (variant === 'stethoscope') {
    return (
      <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
        <circle cx="32" cy="32" r="30" fill="#C7E8D5" fillOpacity="0.45" />
        <path
          d="M22 18V27C22 32.5228 26.4772 37 32 37C37.5228 37 42 32.5228 42 27V18"
          stroke="#173F35"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path d="M32 37V43C32 46.3137 34.6863 49 38 49C41.3137 49 44 46.3137 44 43V39" stroke="#173F35" strokeWidth="2" strokeLinecap="round" />
        <circle cx="44" cy="36" r="4" fill="#F2B9A5" stroke="#173F35" strokeWidth="1.8" />
        <circle cx="22" cy="18" r="2" fill="#173F35" />
        <circle cx="42" cy="18" r="2" fill="#173F35" />
      </svg>
    );
  }
  if (variant === 'care-plan') {
    return (
      <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
        <circle cx="32" cy="32" r="30" fill="#F2B9A5" fillOpacity="0.35" />
        <rect x="20" y="16" width="24" height="32" rx="4" stroke="#173F35" strokeWidth="2" fill="#FAF7EF" />
        <path d="M27 16H37V19C37 20.1046 36.1046 21 35 21H29C27.8954 21 27 20.1046 27 19V16Z" fill="#173F35" />
        <path d="M26 29L29 32L35 26" stroke="#173F35" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M26 39H38" stroke="#A7BCA9" strokeWidth="2" strokeLinecap="round" />
      </svg>
    );
  }
  if (variant === 'microscope') {
    return (
      <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
        <circle cx="32" cy="32" r="30" fill="#C7E8D5" fillOpacity="0.45" />
        <path d="M28 16L34 18L30 33L24 31L28 16Z" stroke="#173F35" strokeWidth="2" strokeLinejoin="round" fill="#FAF7EF" />
        <path d="M33 24C39 26 42 33 40 40C38.5 44.5 34 47 28 47H22" stroke="#173F35" strokeWidth="2" strokeLinecap="round" />
        <path d="M20 47H44" stroke="#173F35" strokeWidth="2" strokeLinecap="round" />
        <path d="M23 39H33" stroke="#F2B9A5" strokeWidth="3" strokeLinecap="round" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
      <circle cx="32" cy="32" r="30" fill="#F2B9A5" fillOpacity="0.35" />
      <path
        d="M32 45C32 45 19 36.8 19 26.8C19 22.8 22.1 20 25.8 20C28.4 20 30.6 21.4 32 23.6C33.4 21.4 35.6 20 38.2 20C41.9 20 45 22.8 45 26.8C45 36.8 32 45 32 45Z"
        fill="#FAF7EF"
        stroke="#173F35"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <circle cx="32" cy="31" r="2.2" fill="#173F35" />
      <circle cx="27.5" cy="27.5" r="1.4" fill="#F2B9A5" />
      <circle cx="36.5" cy="27.5" r="1.4" fill="#F2B9A5" />
    </svg>
  );
};
