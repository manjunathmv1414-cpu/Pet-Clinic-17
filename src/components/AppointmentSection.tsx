import React, { useState, useEffect } from 'react';
import { CheckCircle2, Calendar, Phone, AlertCircle } from 'lucide-react';
import { VETERINARY_SERVICES, VETERINARIANS, CLINIC_INFO } from '../data/clinicData';

interface AppointmentSectionProps {
  preselectedService?: string;
  preselectedDoctor?: string;
  compactHeader?: boolean;
}

interface FormState {
  parentName: string;
  phone: string;
  email: string;
  petName: string;
  petType: string;
  preferredDate: string;
  service: string;
  doctor: string;
  message: string;
}

export const AppointmentSection: React.FC<AppointmentSectionProps> = ({
  preselectedService = '',
  preselectedDoctor = '',
  compactHeader = false,
}) => {
  const todayStr = new Date().toISOString().split('T')[0];

  const [form, setForm] = useState<FormState>({
    parentName: '',
    phone: '',
    email: '',
    petName: '',
    petType: 'Dog',
    preferredDate: '',
    service: preselectedService || VETERINARY_SERVICES[0].title,
    doctor: preselectedDoctor || 'First Available Veterinarian',
    message: '',
  });

  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [submittedBooking, setSubmittedBooking] = useState<FormState | null>(null);

  useEffect(() => {
    if (preselectedService) {
      setForm((prev) => ({ ...prev, service: preselectedService }));
    }
  }, [preselectedService]);

  useEffect(() => {
    if (preselectedDoctor) {
      setForm((prev) => ({ ...prev, doctor: preselectedDoctor }));
    }
  }, [preselectedDoctor]);

  const validate = (): boolean => {
    const nextErrors: Partial<Record<keyof FormState, string>> = {};
    if (!form.parentName.trim()) nextErrors.parentName = 'Please enter your name.';
    if (!/^[+\d\s().-]{7,20}$/.test(form.phone.trim())) {
      nextErrors.phone = 'Enter a valid phone number.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = 'Enter a valid email address.';
    }
    if (!form.petName.trim()) nextErrors.petName = "Please enter your pet's name.";
    if (!form.preferredDate) {
      nextErrors.preferredDate = 'Select a preferred date.';
    } else if (form.preferredDate < todayStr) {
      nextErrors.preferredDate = 'Please choose today or a future date.';
    }
    if (!form.service) nextErrors.service = 'Select a veterinary service.';

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setSubmittedBooking(form);
  };

  const handleReset = () => {
    setSubmittedBooking(null);
    setErrors({});
    setForm((prev) => ({
      ...prev,
      parentName: '',
      phone: '',
      email: '',
      petName: '',
      preferredDate: '',
      message: '',
    }));
  };

  const inputBase =
    'w-full rounded-xl bg-[#FAF7EF] text-[#252C2A] border border-[#173F35]/20 px-4 py-3 text-sm placeholder:text-[#252C2A]/45 focus:outline-none focus:ring-2 focus:ring-[#F2B9A5] focus:border-[#173F35] transition-shadow';

  return (
    <section
      id="book-appointment"
      className="bg-[#173F35] text-[#FAF7EF] py-20 lg:py-28 px-5 sm:px-8"
    >
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        {/* Left Editorial Column */}
        <div className="lg:col-span-5 space-y-6">
          <p className="text-xs font-semibold tracking-wider uppercase text-[#C7E8D5]">
            Appointment Request
          </p>
          {!compactHeader ? (
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight leading-[1.1]">
              Your Pet Deserves{' '}
              <span className="font-serif italic font-normal text-[#F2B9A5]">
                the Best Care.
              </span>
            </h2>
          ) : (
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight leading-[1.1]">
              Your Pet Deserves{' '}
              <span className="font-serif italic font-normal text-[#F2B9A5]">
                the Best Care.
              </span>
            </h1>
          )}
          <p className="text-base text-[#FAF7EF]/80 leading-relaxed max-w-md">
            Reserve a calm, dedicated consultation slot. Our reception coordinator confirms your exact appointment time by phone or email within business hours.
          </p>

          <div className="pt-4 border-t border-[#FAF7EF]/15 space-y-4 text-sm">
            <div className="flex items-start gap-3">
              <Calendar className="w-5 h-5 text-[#C7E8D5] shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold text-[#FAF7EF]">Same-Day Urgent Slots</p>
                <p className="text-[#FAF7EF]/75 text-xs mt-0.5">
                  Reserved daily for sudden illness, injuries, or acute discomfort.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Phone className="w-5 h-5 text-[#F2B9A5] shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold text-[#FAF7EF]">Need Immediate Triage?</p>
                <p className="text-[#FAF7EF]/75 text-xs mt-0.5">
                  Call{' '}
                  <a
                    href={CLINIC_INFO.emergencyPhoneHref}
                    className="underline text-[#F2B9A5] font-medium tabular-nums"
                  >
                    {CLINIC_INFO.emergencyPhoneDisplay}
                  </a>{' '}
                  before arriving for urgent symptoms.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Form Card */}
        <div className="lg:col-span-7 bg-[#FAF7EF] text-[#252C2A] rounded-3xl p-6 sm:p-10 shadow-xl">
          {submittedBooking ? (
            <div className="py-8 space-y-6" role="status" aria-live="polite">
              <div className="w-12 h-12 rounded-full bg-[#C7E8D5] text-[#173F35] flex items-center justify-center">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <div className="space-y-2">
                <h3 className="text-2xl font-semibold text-[#173F35]">
                  Appointment Request Received
                </h3>
                <p className="text-sm text-[#252C2A]/80 leading-relaxed">
                  Thank you, <span className="font-semibold">{submittedBooking.parentName}</span>. Our client care team has logged your request for{' '}
                  <span className="font-semibold">{submittedBooking.petName}</span> ({submittedBooking.petType}) and will reach out to{' '}
                  <span className="font-medium">{submittedBooking.phone}</span> to confirm your time window.
                </p>
              </div>

              <div className="rounded-2xl bg-[#C7E8D5]/30 border border-[#173F35]/10 p-5 grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                <div>
                  <span className="block text-xs text-[#252C2A]/60">Service Requested</span>
                  <span className="font-semibold text-[#173F35]">{submittedBooking.service}</span>
                </div>
                <div>
                  <span className="block text-xs text-[#252C2A]/60">Preferred Date</span>
                  <span className="font-semibold text-[#173F35] tabular-nums">
                    {submittedBooking.preferredDate}
                  </span>
                </div>
                <div>
                  <span className="block text-xs text-[#252C2A]/60">Preferred Veterinarian</span>
                  <span className="font-semibold text-[#173F35]">{submittedBooking.doctor}</span>
                </div>
                <div>
                  <span className="block text-xs text-[#252C2A]/60">Confirmation Email</span>
                  <span className="font-semibold text-[#173F35] break-all">
                    {submittedBooking.email}
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center justify-center px-6 py-3 rounded-full bg-[#173F35] text-[#FAF7EF] text-sm font-semibold hover:bg-[#1e5043] transition-colors"
              >
                Book Another Appointment
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="parentName" className="block text-xs font-semibold text-[#173F35] mb-1.5">
                    Pet Parent&apos;s Name *
                  </label>
                  <input
                    id="parentName"
                    type="text"
                    value={form.parentName}
                    onChange={(e) => setForm({ ...form, parentName: e.target.value })}
                    placeholder="e.g. Maya Lin"
                    className={inputBase}
                    aria-invalid={Boolean(errors.parentName)}
                  />
                  {errors.parentName && (
                    <p className="mt-1 text-xs text-red-700 flex items-center gap-1">
                      <AlertCircle className="w-3.5 h-3.5" />
                      {errors.parentName}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="phone" className="block text-xs font-semibold text-[#173F35] mb-1.5">
                    Phone Number *
                  </label>
                  <input
                    id="phone"
                    type="tel"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    placeholder="(503) 555-0142"
                    className={inputBase}
                    aria-invalid={Boolean(errors.phone)}
                  />
                  {errors.phone && (
                    <p className="mt-1 text-xs text-red-700 flex items-center gap-1">
                      <AlertCircle className="w-3.5 h-3.5" />
                      {errors.phone}
                    </p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="email" className="block text-xs font-semibold text-[#173F35] mb-1.5">
                    Email Address *
                  </label>
                  <input
                    id="email"
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="maya@example.com"
                    className={inputBase}
                    aria-invalid={Boolean(errors.email)}
                  />
                  {errors.email && (
                    <p className="mt-1 text-xs text-red-700 flex items-center gap-1">
                      <AlertCircle className="w-3.5 h-3.5" />
                      {errors.email}
                    </p>
                  )}
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label htmlFor="petName" className="block text-xs font-semibold text-[#173F35] mb-1.5">
                      Pet Name *
                    </label>
                    <input
                      id="petName"
                      type="text"
                      value={form.petName}
                      onChange={(e) => setForm({ ...form, petName: e.target.value })}
                      placeholder="e.g. Milo"
                      className={inputBase}
                      aria-invalid={Boolean(errors.petName)}
                    />
                    {errors.petName && (
                      <p className="mt-1 text-xs text-red-700 flex items-center gap-1">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>Required</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="petType" className="block text-xs font-semibold text-[#173F35] mb-1.5">
                      Pet Type *
                    </label>
                    <select
                      id="petType"
                      value={form.petType}
                      onChange={(e) => setForm({ ...form, petType: e.target.value })}
                      className={inputBase}
                    >
                      <option value="Dog">Dog</option>
                      <option value="Cat">Cat</option>
                      <option value="Small Mammal">Small Mammal</option>
                      <option value="Multiple Pets">Multiple Pets</option>
                    </select>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="preferredDate" className="block text-xs font-semibold text-[#173F35] mb-1.5">
                    Preferred Appointment Date *
                  </label>
                  <input
                    id="preferredDate"
                    type="date"
                    min={todayStr}
                    value={form.preferredDate}
                    onChange={(e) => setForm({ ...form, preferredDate: e.target.value })}
                    className={inputBase}
                    aria-invalid={Boolean(errors.preferredDate)}
                  />
                  {errors.preferredDate && (
                    <p className="mt-1 text-xs text-red-700 flex items-center gap-1">
                      <AlertCircle className="w-3.5 h-3.5" />
                      {errors.preferredDate}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="service" className="block text-xs font-semibold text-[#173F35] mb-1.5">
                    Service Required *
                  </label>
                  <select
                    id="service"
                    value={form.service}
                    onChange={(e) => setForm({ ...form, service: e.target.value })}
                    className={inputBase}
                  >
                    {VETERINARY_SERVICES.map((s) => (
                      <option key={s.slug} value={s.title}>
                        {s.title}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="doctor" className="block text-xs font-semibold text-[#173F35] mb-1.5">
                  Preferred Veterinarian (Optional)
                </label>
                <select
                  id="doctor"
                  value={form.doctor}
                  onChange={(e) => setForm({ ...form, doctor: e.target.value })}
                  className={inputBase}
                >
                  <option value="First Available Veterinarian">First Available Veterinarian</option>
                  {VETERINARIANS.map((vet) => (
                    <option key={vet.slug} value={vet.name}>
                      {vet.name} — {vet.role}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="message" className="block text-xs font-semibold text-[#173F35] mb-1.5">
                  Message or Symptoms (Optional)
                </label>
                <textarea
                  id="message"
                  rows={3}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="Share any symptoms, preferred morning/afternoon timing, or questions for the doctor…"
                  className={inputBase}
                />
              </div>

              <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <button
                  type="submit"
                  className="inline-flex items-center justify-center px-7 py-3.5 rounded-full bg-[#F2B9A5] text-[#173F35] text-sm font-semibold hover:bg-[#e8a892] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#173F35] cursor-pointer"
                >
                  Schedule an Appointment
                </button>
                <p className="text-xs text-[#252C2A]/65">
                  Or call directly:{' '}
                  <a href={CLINIC_INFO.phoneHref} className="font-semibold text-[#173F35] underline tabular-nums">
                    {CLINIC_INFO.phoneDisplay}
                  </a>
                </p>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
};
