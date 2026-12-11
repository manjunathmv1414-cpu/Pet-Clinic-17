export interface VeterinaryService {
  slug: string;
  number: string;
  title: string;
  category: 'Preventive & Wellness' | 'Medicine & Diagnostics' | 'Surgery & Urgent Care';
  shortDescription: string;
  fullDescription: string;
  surface: 'cream' | 'mint' | 'forest';
  iconKey: 'consultation' | 'vaccination' | 'surgery' | 'diagnostics' | 'dental' | 'nutrition' | 'emergency' | 'grooming';
  duration: string;
  clinicalHighlights: string[];
  whatToExpect: string[];
  equipmentUsed: string[];
  preparationTips: string[];
}

export interface VeterinarianProfile {
  slug: string;
  name: string;
  qualification: string;
  role: string;
  expertise: string[];
  practiceFocus: string;
  experienceNote: string;
  portraitUrl: string;
  consultationDays: string;
  bio: string;
  education: string[];
  clinicalApproach: string;
}

export interface FacilitySpace {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  imageUrl: string;
  features: string[];
}

export interface PatientStory {
  id: string;
  petName: string;
  speciesAndBreed: string;
  careCategory: string;
  ownerName: string;
  quote: string;
  imageUrl: string;
  verificationNote: string;
}

export interface HealthArticle {
  slug: string;
  title: string;
  category: 'Pet Nutrition' | 'Vaccination Guide' | 'Dog Health' | 'Cat Health' | 'Preventive Care' | 'Veterinary Advice';
  readTime: string;
  publishedDate: string;
  authorName: string;
  authorQualification: string;
  excerpt: string;
  imageUrl: string;
  keyTakeaways: string[];
  bodyParagraphs: string[];
}

export interface FaqItem {
  id: string;
  group: 'Appointments & Visits' | 'Diagnostics & Surgery' | 'Preventive Care' | 'Urgent Care';
  question: string;
  answer: string;
}

export const CLINIC_IMAGES = {
  heroCompanion: '/src/assets/images/hero_vet_companion_1794999821783.jpg',
  surgicalSuite: '/src/assets/images/clinic_surgical_suite_1794999825479.jpg',
  wellnessRoom: '/src/assets/images/clinic_wellness_room_1794999828994.jpg',
  vetElena: '/src/assets/images/vet_portrait_elena_1794999825762.jpg',
  vetMarcus: '/src/assets/images/vet_portrait_marcus_1794999826263.jpg',
  vetSarah: '/src/assets/images/vet_portrait_priya_1794999825373.jpg',
  petDog: '/src/assets/images/pet_editorial_dog_1794999826471.jpg',
  petCat: '/src/assets/images/pet_editorial_cat_1794999827584.jpg',
} as const;

export const CLINIC_INFO = {
  brandName: 'Alder & Grove',
  fullName: 'Alder & Grove Veterinary Hospital',
  tagline: 'Compassionate Care. Expert Hands. Happier Pets.',
  addressLine1: '1420 NW Flanders St',
  addressLine2: 'Portland, OR 97209',
  coordinates: { lat: 45.5256, lng: -122.6854 },
  phoneDisplay: '(503) 555-0194',
  phoneHref: 'tel:+15035550194',
  whatsappHref: 'https://wa.me/15035550194?text=Hello%20Alder%20%26%20Grove%20Veterinary%20Hospital%2C%20I%20would%20like%20to%20inquire%20about%20an%20appointment.',
  whatsappDisplay: '+1 (503) 555-0194',
  email: 'care@alderandgrovevet.com',
  emergencyPhoneDisplay: '(503) 555-0199',
  emergencyPhoneHref: 'tel:+15035550199',
  emergencyNote: 'Dedicated urgent triage desk during clinic hours; 24/7 partner referral coordination after hours.',
  hours: [
    { days: 'Monday – Friday', time: '08:00 AM – 07:00 PM' },
    { days: 'Saturday – Sunday', time: '09:00 AM – 05:00 PM' },
    { days: 'Urgent Triage Window', time: 'Same-day reserved slots daily' },
  ],
};

export interface TrustPillar {
  id: string;
  label: string;
  detail: string;
  statusTag: string;
}

export const TRUST_PILLARS: TrustPillar[] = [
  {
    id: 'team',
    label: 'Experienced Veterinary Team',
    detail: 'Licensed Doctors of Veterinary Medicine leading every consultation and surgical plan.',
    statusTag: 'DVM-Led Consultations',
  },
  {
    id: 'diagnostics',
    label: 'Modern Diagnostic Facilities',
    detail: 'Digital radiography, point-of-care ultrasound, and rapid in-house hematology.',
    statusTag: 'On-Site Lab & Imaging',
  },
  {
    id: 'preventive',
    label: 'Preventive & Wellness Care',
    detail: 'Life-stage immunization schedules, parasite screening, and annual baseline panels.',
    statusTag: 'Individualized Protocols',
  },
  {
    id: 'support',
    label: 'Compassionate Pet Support',
    detail: 'Separate canine and feline acoustic suites built around low-stress handling.',
    statusTag: 'Fear-Informed Handling',
  },
];

export const VETERINARY_SERVICES: VeterinaryService[] = [
  {
    slug: 'general-veterinary-consultation',
    number: '01',
    title: 'General Veterinary Consultation',
    category: 'Preventive & Wellness',
    shortDescription: 'Unrushed nose-to-tail physical examinations with dedicated time for pet parent questions.',
    fullDescription:
      'Every appointment begins with a thorough, unhurried clinical history review and gentle physical assessment in species-separated consultation rooms. We evaluate cardiovascular, respiratory, musculoskeletal, dermatologic, and ophthalmic health before outlining clear next steps.',
    surface: 'cream',
    iconKey: 'consultation',
    duration: '30 – 45 minutes',
    clinicalHighlights: [
      'Complete nose-to-tail physical evaluation',
      'Body condition and pain scoring at every visit',
      'Written clinical summary shared after consultation',
    ],
    whatToExpect: [
      'Calm check-in directly into a canine or feline-only exam suite',
      'Gentle handling with warm surfaces and non-slip examination tables',
      'Clear discussion of findings, diagnostic options, and preventive goals',
    ],
    equipmentUsed: [
      'Digital otoscopes and ophthalmoscopes',
      'Acoustic pediatric/veterinary stethoscopes',
      'Low-profile precision veterinary weight scales',
    ],
    preparationTips: [
      'Bring any prior vaccination records or recent lab reports',
      'Note changes in appetite, water intake, energy, or stool',
      'Use a secure carrier for cats and a fixed-length leash for dogs',
    ],
  },
  {
    slug: 'vaccination-preventive-care',
    number: '02',
    title: 'Vaccination & Preventive Care',
    category: 'Preventive & Wellness',
    shortDescription: 'Tailored core and lifestyle immunization schedules paired with year-round parasite protection.',
    fullDescription:
      'Preventive medicine protects your companion from avoidable infectious diseases while adapting to their actual lifestyle, travel habits, and local exposure risks. We avoid one-size-fits-all protocols and verify immunity thoughtfully.',
    surface: 'mint',
    iconKey: 'vaccination',
    duration: '20 – 30 minutes',
    clinicalHighlights: [
      'Core and lifestyle-specific canine & feline vaccines',
      'Pre-vaccination wellness check before every dose',
      'Tick, flea, heartworm, and intestinal parasite guidance',
    ],
    whatToExpect: [
      'Review of age, indoor/outdoor exposure, and boarding plans',
      'Gentle subcutaneous administration using distraction treats',
      'Updated digital immunization certificate sent to your inbox',
    ],
    equipmentUsed: [
      'Temperature-monitored medical vaccine cold chain',
      'Micro-gauge comfort needles',
      'In-house fecal flotation and heartworm antigen screening',
    ],
    preparationTips: [
      'Reschedule if your pet has had fever, vomiting, or lethargy in the past 48 hours',
      'Bring previous clinic records for booster alignment',
    ],
  },
  {
    slug: 'pet-surgery',
    number: '03',
    title: 'Pet Surgery',
    category: 'Surgery & Urgent Care',
    shortDescription: 'Dedicated positive-pressure surgical suite with continuous multiparameter anesthesia monitoring.',
    fullDescription:
      'From routine spay and neuter procedures to soft-tissue mass removals, gastrointestinal foreign-body retrieval, and orthopedic stabilization, every surgical patient receives individualized pre-anesthetic screening, multimodal pain management, and dedicated recovery nursing.',
    surface: 'forest',
    iconKey: 'surgery',
    duration: 'Day admission with scheduled discharge',
    clinicalHighlights: [
      'Pre-anesthetic blood chemistry and ECG screening',
      'Dedicated surgical nurse monitoring vitals continuously',
      'Warm-air convective recovery blankets and pain protocols',
    ],
    whatToExpect: [
      'Morning admission with pre-surgical exam and IV catheter placement',
      'Direct phone update from the surgeon immediately after closure',
      'Hands-on discharge coaching covering wound care and medications',
    ],
    equipmentUsed: [
      'Isoflurane/Sevoflurane precision vaporizers with mechanical ventilation',
      'Multiparameter ECG, capnography, SpO2, and blood pressure monitors',
      'Bipolar electrosurgery and warm-air patient warming systems',
    ],
    preparationTips: [
      'Withhold food as directed the evening prior (water typically allowed until morning)',
      'Inform our team of all supplements or current medications',
    ],
  },
  {
    slug: 'diagnostic-laboratory-services',
    number: '04',
    title: 'Diagnostic & Laboratory Services',
    category: 'Medicine & Diagnostics',
    shortDescription: 'Rapid in-house blood panels, digital X-ray, and abdominal ultrasound for timely clinical answers.',
    fullDescription:
      'When your pet is unwell, waiting days for outside lab work creates unnecessary stress. Our on-site diagnostic wing delivers hematology, organ chemistry, urinalysis, cytology, digital radiography, and point-of-care ultrasonography during the same visit.',
    surface: 'cream',
    iconKey: 'diagnostics',
    duration: '15 – 45 minutes',
    clinicalHighlights: [
      'Same-visit complete blood count and chemistry profiles',
      'Low-dose digital radiography with rapid radiologist review',
      'Non-invasive thoracic and abdominal ultrasound',
    ],
    whatToExpect: [
      'Low-stress sample collection by fear-informed technicians',
      'Real-time screen review with your veterinarian',
      'Coordinated specialist tele-radiology consultation when indicated',
    ],
    equipmentUsed: [
      'Direct digital DR radiography flat-panel system',
      'High-frequency Doppler ultrasound suite',
      'Automated hematology, chemistry, and electrolyte analyzers',
    ],
    preparationTips: [
      'An 8-hour fast may be advised prior to scheduled abdominal ultrasound or lipid panels',
      'Fresh morning urine samples can be helpful if urinary symptoms are present',
    ],
  },
  {
    slug: 'dental-care',
    number: '05',
    title: 'Dental Care',
    category: 'Medicine & Diagnostics',
    shortDescription: 'Full-mouth digital dental radiography, ultrasonic scaling, and periodontal therapy.',
    fullDescription:
      'Periodontal disease often hides beneath the gumline long before bad breath appears. Our dental suite pairs comprehensive oral exams with full-mouth dental X-rays under carefully monitored anesthesia to detect root pathology early and preserve comfort.',
    surface: 'mint',
    iconKey: 'dental',
    duration: 'Half-day dental admission',
    clinicalHighlights: [
      'Full-mouth intraoral digital X-rays included in every COHAT',
      'Ultrasonic scaling, polishing, and periodontal charting',
      'Nerve blocks and gentle extractions only when clinically needed',
    ],
    whatToExpect: [
      'Pre-anesthetic blood screening and cardiovascular check',
      'Complete tooth-by-tooth probing and radiographic review',
      'Before-and-after oral report with home brushing coaching',
    ],
    equipmentUsed: [
      'Digital intraoral dental sensor radiography',
      'High-speed fiber-optic dental unit and ultrasonic piezo scaler',
      'Dedicated heated dental table with airway protection',
    ],
    preparationTips: [
      'Follow pre-anesthetic fasting instructions provided at booking',
      'Let us know if your pet drops kibble or chews on one side',
    ],
  },
  {
    slug: 'pet-nutrition-wellness',
    number: '06',
    title: 'Pet Nutrition & Wellness',
    category: 'Preventive & Wellness',
    shortDescription: 'Evidence-based clinical diet planning for weight management, allergies, and organ support.',
    fullDescription:
      'Nutrition shapes longevity, joint mobility, skin health, and metabolic resilience. Our veterinarians calculate exact daily caloric targets and formulate therapeutic nutrition plans for puppies, kittens, senior companions, and pets managing renal or gastrointestinal conditions.',
    surface: 'cream',
    iconKey: 'nutrition',
    duration: '30 minutes',
    clinicalHighlights: [
      'Resting energy requirement & portion calibration',
      'Elimination diet trials for chronic skin or GI sensitivities',
      'Senior mobility and metabolic wellness check-ins',
    ],
    whatToExpect: [
      'Detailed audit of current meals, treats, and supplements',
      'Body condition and muscle condition scoring',
      'Practical transition schedule and weight follow-up plan',
    ],
    equipmentUsed: [
      'Precision digital weight monitoring',
      'Veterinary clinical nutrition formulation calculators',
    ],
    preparationTips: [
      'Snap a photo of your pet food ingredient label and treat bags',
      'Measure how many scoops or grams your pet currently eats daily',
    ],
  },
  {
    slug: 'emergency-veterinary-care',
    number: '07',
    title: 'Emergency Veterinary Care',
    category: 'Surgery & Urgent Care',
    shortDescription: 'Priority daytime triage for acute illness, toxin ingestion, wounds, and respiratory distress.',
    fullDescription:
      'Sudden injuries, allergic reactions, or acute gastrointestinal distress cannot wait for next week. We reserve daily urgent-care slots and maintain an immediate stabilization bay equipped with oxygen therapy, IV fluid pumps, and emergency point-of-care diagnostics.',
    surface: 'forest',
    iconKey: 'emergency',
    duration: 'Immediate triage priority',
    clinicalHighlights: [
      'Immediate nurse triage upon arrival or phone call',
      'Oxygen therapy, IV stabilization, and pain relief',
      'Seamless transfer coordination for overnight ICU care when needed',
    ],
    whatToExpect: [
      'Call ahead when possible so our triage bay is ready at the door',
      'Rapid vital assessment within minutes of arrival',
      'Transparent cost estimates prior to diagnostic and treatment steps',
    ],
    equipmentUsed: [
      'Flow-by and oxygen cage stabilization units',
      'FAST ultrasound for rapid internal screening',
      'Infusion and syringe pumps for precision fluid therapy',
    ],
    preparationTips: [
      'Call (503) 555-0199 before departing so we can prepare triage',
      'Bring packaging of any suspected ingested plant, food, or medication',
    ],
  },
  {
    slug: 'grooming-hygiene',
    number: '08',
    title: 'Grooming & Hygiene',
    category: 'Preventive & Wellness',
    shortDescription: 'Dermatologist-aligned medicated baths, sanitary trims, nail care, and ear hygiene.',
    fullDescription:
      'Clinical hygiene supports skin barrier health—especially for dogs and cats prone to seasonal allergies, matted coats, or sensitive ears. Performed in a calm, quiet grooming suite with veterinary oversight for senior or anxious pets.',
    surface: 'cream',
    iconKey: 'grooming',
    duration: '45 – 90 minutes',
    clinicalHighlights: [
      'Vet-approved hypoallergenic and medicated shampoos',
      'Gentle low-noise drying and stress-free nail trims',
      'Ear canal cleaning and sanitary coat maintenance',
    ],
    whatToExpect: [
      'Skin and coat inspection prior to bathing',
      'One-on-one quiet session without crowded holding cages',
      'Notes flagged directly to your veterinarian if skin inflammation is spotted',
    ],
    equipmentUsed: [
      'Temperature-controlled hydro-massage bathing station',
      'Low-decibel variable dryers and sanitized ceramic clippers',
    ],
    preparationTips: [
      'Mention sensitive paws, ear discomfort, or senior arthritis beforehand',
      'Ensure routine vaccinations are current for hygiene appointments',
    ],
  },
];

export const VETERINARIANS: VeterinarianProfile[] = [
  {
    slug: 'dr-claire-bennett',
    name: 'Dr. Claire Bennett',
    qualification: 'DVM · Small Animal Internal Medicine',
    role: 'Medical Director & Lead Physician',
    expertise: ['Preventive Medicine', 'Endocrinology', 'Geriatric Wellness'],
    practiceFocus: 'Internal medicine, senior pet longevity, and gentle chronic-care management.',
    experienceNote: 'Profile template · Verify credentials & years of practice before publishing',
    portraitUrl: CLINIC_IMAGES.vetElena,
    consultationDays: 'Mon, Tue, Thu, Fri',
    bio: 'Dr. Claire Bennett leads clinical standards at Alder & Grove with a focus on unhurried diagnostics and clear, compassionate communication with pet parents. She partners closely with families navigating complex endocrine, renal, and senior comfort care.',
    education: [
      'Doctor of Veterinary Medicine (DVM) — Accredited Veterinary Medical College',
      'Rotating Small Animal Medicine & Surgery Internship',
      'Fear-Informed Clinical Handling Certification',
    ],
    clinicalApproach:
      'Every pet communicates differently. Taking five quiet minutes to listen—both to the family and to the animal on the table—often prevents unnecessary stress and leads to better medicine.',
  },
  {
    slug: 'dr-david-harrison',
    name: 'Dr. David Harrison',
    qualification: 'DVM · Soft-Tissue Surgery & Dentistry',
    role: 'Lead Veterinary Surgeon',
    expertise: ['Soft-Tissue Surgery', 'Oral & Dental Surgery', 'Pain Management'],
    practiceFocus: 'Minimally invasive soft-tissue procedures, dental radiography, and multimodal analgesia.',
    experienceNote: 'Profile template · Verify credentials & years of practice before publishing',
    portraitUrl: CLINIC_IMAGES.vetMarcus,
    consultationDays: 'Mon, Wed, Thu, Sat',
    bio: 'Dr. David Harrison oversees the surgical theatre and dental unit. Known for his calm bedside presence, he combines precise surgical technique with proactive pre- and post-operative pain management so companions recover comfortably at home.',
    education: [
      'Doctor of Veterinary Medicine (DVM) — Accredited Veterinary Medical College',
      'Advanced Continuing Education in Veterinary Dentistry & Oral Surgery',
      'Small Animal Soft-Tissue Surgical Foundations',
    ],
    clinicalApproach:
      'Surgical excellence goes beyond the operating room—it lives in meticulous pre-anesthetic screening, gentle tissue handling, and honest recovery guidance.',
  },
  {
    slug: 'dr-sarah-jenkins',
    name: 'Dr. Sarah Jenkins',
    qualification: 'DVM · Feline Medicine & Diagnostic Imaging',
    role: 'Feline Care & Ultrasound Lead',
    expertise: ['Feline Internal Medicine', 'Abdominal Ultrasound', 'Preventive Nutrition'],
    practiceFocus: 'Cat-friendly clinical care, point-of-care ultrasonography, and life-stage nutrition.',
    experienceNote: 'Profile template · Verify credentials & years of practice before publishing',
    portraitUrl: CLINIC_IMAGES.vetSarah,
    consultationDays: 'Tue, Wed, Fri, Sun',
    bio: 'Dr. Sarah Jenkins champions our quiet feline wing and diagnostic ultrasound program. She works closely with cat guardians to spot subtle behavioral signs of discomfort early and create calm, low-anxiety clinic visits.',
    education: [
      'Doctor of Veterinary Medicine (DVM) — Accredited Veterinary Medical College',
      'Feline-Friendly Practice & Behavioral Wellness Training',
      'Abdominal & Thoracic Point-of-Care Ultrasound Certification',
    ],
    clinicalApproach:
      'Cats hide discomfort remarkably well. Designing spaces and diagnostics specifically around feline senses lets us uncover answers gently.',
  },
];

export const CLINIC_FACILITIES: FacilitySpace[] = [
  {
    id: 'surgical-suite',
    title: 'Positive-Pressure Surgical & Imaging Wing',
    subtitle: 'Cleanroom Standards · Continuous Telemetry',
    description:
      'Enclosed behind acoustic glass partitions, our surgical theatre pairs scrubbed cleanroom airflow with direct-digital radiography and integrated anesthesia monitoring.',
    imageUrl: CLINIC_IMAGES.surgicalSuite,
    features: [
      'HEPA-filtered positive-pressure surgical air exchange',
      'Dedicated dental radiography & ultrasonic suite',
      'Direct adjacent imaging room to minimize patient movement',
    ],
  },
  {
    id: 'consultation-lounge',
    title: 'Species-Separated Lounges & Exam Suites',
    subtitle: 'Warm Daylight · Acoustic Calm',
    description:
      'Instead of noisy rows of plastic chairs, families settle into sunlit natural oak alcoves with separate entry paths for dogs and cats, calming pheromone diffusion, and warm exam tables.',
    imageUrl: CLINIC_IMAGES.wellnessRoom,
    features: [
      'Separate canine and feline reception and exam zones',
      'Non-slip warm examination mats and floor-level big-dog exams',
      'Natural daylight and sound-dampened plaster walls',
    ],
  },
  {
    id: 'recovery-ward',
    title: 'Quiet Recovery & Observation Suites',
    subtitle: '1-to-1 Nursing · Temperature Controlled',
    description:
      'Post-procedure patients wake in softly lit, heated observation suites within continuous line-of-sight of our nursing station—never stacked in loud metal runs.',
    imageUrl: CLINIC_IMAGES.petCat,
    features: [
      'Individual radiant floor warming and soft bedding',
      'Feline-only quiet recovery cubbies away from barking',
      'Continuous nurse pain-scale and comfort rounding',
    ],
  },
];

export const HEALTHCARE_JOURNEY = [
  {
    step: '01',
    title: 'Book an Appointment',
    description: 'Select your preferred date, service, and doctor online or by phone in under two minutes.',
  },
  {
    step: '02',
    title: 'Meet the Veterinarian',
    description: 'Settle straight into a quiet canine or feline suite with zero crowded waiting-room stress.',
  },
  {
    step: '03',
    title: 'Diagnosis & Consultation',
    description: 'Receive a thorough physical exam and same-visit diagnostic imaging or lab results if needed.',
  },
  {
    step: '04',
    title: 'Personalized Treatment',
    description: 'Review clear, transparent treatment options tailored to your pet’s age, comfort, and routine.',
  },
  {
    step: '05',
    title: 'Follow-up & Wellness Care',
    description: 'Go home with written care instructions, direct nurse check-ins, and long-term preventive guidance.',
  },
];

export const PATIENT_STORIES: PatientStory[] = [
  {
    id: 'story-milo',
    petName: 'Milo',
    speciesAndBreed: 'Australian Shepherd · 4 Years',
    careCategory: 'Preventive Wellness & Nutrition',
    ownerName: 'Hannah & Lucas R.',
    quote:
      'Milo used to tremble at the vet, yet here he walked straight onto the woven mat in the sunlit exam room. Dr. Bennett explained every blood marker clearly without rushing us.',
    imageUrl: CLINIC_IMAGES.petDog,
    verificationNote: 'Client story example · Replace with verified clinic permission reviews',
  },
  {
    id: 'story-cleo',
    petName: 'Cleo',
    speciesAndBreed: 'British Shorthair · 7 Years',
    careCategory: 'Feline Dental & Ultrasound',
    ownerName: 'Nadia M.',
    quote:
      'Having a separate feline entrance changed everything for Cleo. We had her dental X-rays and bloodwork explained step by step, and she was purring on her blanket that same evening.',
    imageUrl: CLINIC_IMAGES.petCat,
    verificationNote: 'Client story example · Replace with verified clinic permission reviews',
  },
  {
    id: 'story-barnaby',
    petName: 'Barnaby & Pip',
    speciesAndBreed: 'Golden Retriever & Tabby Cat',
    careCategory: 'Multi-Pet Family Care',
    ownerName: 'Thomas K.',
    quote:
      'Our dog and cat share one coordinated wellness calendar. The doctors take time to show us X-rays on screen and follow up personally after every procedure.',
    imageUrl: CLINIC_IMAGES.heroCompanion,
    verificationNote: 'Client story example · Replace with verified clinic permission reviews',
  },
];

export const KNOWLEDGE_ARTICLES: HealthArticle[] = [
  {
    slug: 'annual-bloodwork-preventive-care',
    title: 'Why Annual Baseline Bloodwork Matters Before Symptoms Appear',
    category: 'Preventive Care',
    readTime: '5 min read',
    publishedDate: 'October 2026',
    authorName: 'Dr. Claire Bennett',
    authorQualification: 'DVM · Internal Medicine',
    excerpt:
      'Dogs and cats naturally mask subtle metabolic shifts. Establishing healthy organ baselines helps veterinarians spot kidney, liver, or thyroid changes years earlier.',
    imageUrl: CLINIC_IMAGES.petDog,
    keyTakeaways: [
      'Individual normal ranges vary—comparing your pet to their own prior baseline is far more sensitive than generic lab cutoffs.',
      'Early renal and endocrine markers respond best to gentle dietary adjustments before acute illness sets in.',
      'In-house chemistry panels deliver actionable results during a single 30-minute wellness visit.',
    ],
    bodyParagraphs: [
      'Because companion animals instinctively conceal discomfort, physical examinations alone cannot always detect early internal organ strain. By the time increased thirst or subtle weight loss becomes noticeable at home, kidney or hepatic reserves may already be working harder than usual.',
      'Annual baseline bloodwork—comprising a complete blood count, chemistry profile, and urinalysis—creates a personalized health fingerprint for your dog or cat. Rather than comparing your pet solely to broad population averages, your veterinarian can track subtle year-over-year trends.',
      'When mild shifts are caught early, interventions are often remarkably simple: adjusting dietary phosphorus or protein quality, refining hydration habits, or scheduling closer six-month monitoring rather than emergency hospitalization.',
    ],
  },
  {
    slug: 'stress-free-feline-clinic-visits',
    title: 'Preparing Your Cat for a Calm, Low-Stress Veterinary Visit',
    category: 'Cat Health',
    readTime: '4 min read',
    publishedDate: 'October 2026',
    authorName: 'Dr. Sarah Jenkins',
    authorQualification: 'DVM · Feline Medicine',
    excerpt:
      'Carrier familiarity, pheromone sprays, and feline-only waiting alcoves transform clinic visits from a stressful scramble into a calm routine.',
    imageUrl: CLINIC_IMAGES.petCat,
    keyTakeaways: [
      'Leave the hard-sided carrier open in a sunlit room weeks before the appointment so it becomes a familiar resting spot.',
      'Bring a towel or blanket carrying your home scent to drape gently over the carrier during car travel.',
      'Top-loading carriers allow veterinarians to perform much of the exam while your cat remains relaxed inside the lower tray.',
    ],
    bodyParagraphs: [
      'For many indoor cats, the carrier only appears on clinic days—making the sight of it an immediate trigger for hiding. Turning the carrier into everyday furniture with a soft fleece mat and occasional treats breaks that association.',
      'On appointment morning, lining the carrier with an unwashed blanket from your cat’s favorite napping spot keeps familiar comforting scents close. Carrying the crate steadily from underneath, rather than swinging it by the top handle, prevents motion unease.',
      'Inside our feline-only suites, we let cats step out at their own pace, keeping voices low and movements predictable while conducting unhurried exams.',
    ],
  },
  {
    slug: 'canine-feline-vaccination-guide',
    title: 'Core vs. Lifestyle Vaccines: Building a Tailored Immunization Plan',
    category: 'Vaccination Guide',
    readTime: '6 min read',
    publishedDate: 'September 2026',
    authorName: 'Dr. Claire Bennett',
    authorQualification: 'DVM · Internal Medicine',
    excerpt:
      'Understanding how core immunity differs from lifestyle vaccines helps pet parents protect companions without unnecessary boosters.',
    imageUrl: CLINIC_IMAGES.heroCompanion,
    keyTakeaways: [
      'Core vaccines protect all dogs and cats against severe, widespread pathogens regardless of lifestyle.',
      'Lifestyle vaccines—such as Bordetella, Leptospirosis, or FeLV—depend on hiking, boarding, and outdoor exposure.',
      'Every vaccine visit includes a complete physical exam to confirm your pet is healthy enough for immunization.',
    ],
    bodyParagraphs: [
      'Immunization is one of the highest-impact tools in veterinary preventive medicine, yet modern protocols are no longer one-size-fits-all. While core vaccines guard every dog and cat against high-risk infectious diseases, lifestyle vaccines should reflect how your companion actually lives.',
      'A city dog attending weekly daycare or hiking near regional waterways faces very different exposures than a senior lap dog strolling quiet neighborhood sidewalks. Similarly, an exclusively indoor cat has distinct needs compared to an adventurous cat with supervised patio access.',
      'During each annual consultation, your veterinarian reviews travel, grooming, boarding, and local seasonal risks to design a balanced, gentle immunization schedule.',
    ],
  },
  {
    slug: 'decoding-pet-dental-health',
    title: 'Beyond Bad Breath: What Happens Beneath the Gumline',
    category: 'Veterinary Advice',
    readTime: '5 min read',
    publishedDate: 'September 2026',
    authorName: 'Dr. David Harrison',
    authorQualification: 'DVM · Surgery & Dentistry',
    excerpt:
      'Over half of dental pathology hides below the gum margin. Full-mouth dental X-rays let veterinary teams treat hidden tooth discomfort early.',
    imageUrl: CLINIC_IMAGES.surgicalSuite,
    keyTakeaways: [
      'Clean-looking crowns can still conceal root abscesses or feline tooth resorption below the gumline.',
      'Anesthesia-free scraping leaves subgingival plaque untouched and risks enamel damage.',
      'Daily VOHC-accepted brushing or dental chews meaningfully extends intervals between clinical cleanings.',
    ],
    bodyParagraphs: [
      'Pet parents are often surprised to learn that cats and dogs rarely stop eating even when a molar is cracked or painful—survival instincts push them to keep chewing on the opposite side.',
      'Because roughly 60% of each tooth structure sits beneath the gums, visual inspection in an awake exam room only tells part of the story. Comprehensive Oral Health Assessment and Treatment (COHAT) pairs gentle general anesthesia with full-mouth digital radiographs.',
      'Once tartar is ultrasonically cleared and enamel is polished smooth, establishing a quick 30-second evening tooth-brushing habit helps keep gums pink and comfortable for years.',
    ],
  },
  {
    slug: 'balanced-nutrition-healthy-weight',
    title: 'Portion Precision: Supporting Joint & Metabolic Longevity Through Diet',
    category: 'Pet Nutrition',
    readTime: '4 min read',
    publishedDate: 'August 2026',
    authorName: 'Dr. Sarah Jenkins',
    authorQualification: 'DVM · Feline Medicine',
    excerpt:
      'Measuring meals by gram weight rather than guesswork scoops helps maintain lean muscle mass and eases lifetime strain on hips and knees.',
    imageUrl: CLINIC_IMAGES.wellnessRoom,
    keyTakeaways: [
      'Even a few extra pounds on a small dog or cat significantly increases joint load and inflammatory signaling.',
      'Treat calories should stay under 10% of daily intake to avoid unbalancing essential micronutrients.',
      'Weight-management plans focus on gentle, sustainable pacing paired with high-satiety protein.',
    ],
    bodyParagraphs: [
      'Keeping a companion at a lean, athletic body condition score is one of the clearest clinical predictors of mobility and comfort in their senior years. Yet scoop sizes vary dramatically, and training treats add up quickly.',
      'During a nutrition consultation, we calculate resting and maintenance energy requirements based on lean target weight rather than current scale weight, then translate that into clear daily grams or measured portions.',
      'By swapping high-calorie biscuits for crisp vegetable bites or reserved kibble from the daily ration, dogs and cats feel satisfied while shedding excess joint load comfortably.',
    ],
  },
  {
    slug: 'recognizing-canine-mobility-clues',
    title: 'Subtle Mobility Clues in Active & Senior Dogs',
    category: 'Dog Health',
    readTime: '5 min read',
    publishedDate: 'August 2026',
    authorName: 'Dr. David Harrison',
    authorQualification: 'DVM · Surgery & Dentistry',
    excerpt:
      'Hesitating at the car door or slowing on evening walks often signals treatable joint stiffness rather than simple aging.',
    imageUrl: CLINIC_IMAGES.petDog,
    keyTakeaways: [
      'Stiffness after resting, lagging behind on walks, or licking a wrist joint are early orthopedic cues.',
      'Modern multimodal comfort plans blend weight control, omega-3s, targeted physiotherapy, and safe medications.',
      'Short, consistent daily leash walks support muscle tone better than intense weekend fetch.',
    ],
    bodyParagraphs: [
      'Aging itself is not a painful condition—when an older dog stops bounding up stairs or pauses before jumping onto the sofa, underlying osteoarthritis or soft-tissue soreness is usually the reason.',
      'Early orthopedic assessments examine joint range of motion, muscle symmetry, and gait mechanics before discomfort limits daily joy. Digital X-rays clarify whether stiffness stems from hip dysplasia, cruciate strain, or spinal spondylosis.',
      'Combined with home adaptations like non-slip rugs and gentle physical conditioning, targeted veterinary comfort plans restore confidence and tail wags.',
    ],
  },
];

export const CLINIC_FAQS: FaqItem[] = [
  {
    id: 'faq-1',
    group: 'Appointments & Visits',
    question: 'How early should we arrive for our first appointment?',
    answer:
      'Arriving 10 minutes before your scheduled consultation gives your companion time to settle calmly while we review prior records. Cats are escorted directly into our feline-only suites upon arrival.',
  },
  {
    id: 'faq-2',
    group: 'Appointments & Visits',
    question: 'Do you separate dogs and cats inside the clinic?',
    answer:
      'Yes. Our lounge and consultation wings feature dedicated feline and canine zones with acoustic separation and calming pheromones to keep sensitive cats and reactive dogs comfortable.',
  },
  {
    id: 'faq-3',
    group: 'Diagnostics & Surgery',
    question: 'Are bloodwork and X-ray results available the same day?',
    answer:
      'Our in-house hematology, chemistry, urinalysis, and digital radiography suites provide results during your visit so your veterinarian can walk through findings on screen before you head home.',
  },
  {
    id: 'faq-4',
    group: 'Diagnostics & Surgery',
    question: 'How is my pet monitored during anesthesia and surgery?',
    answer:
      'Every surgical and dental patient undergoes pre-anesthetic screening, receives an individualized analgesia plan, and is monitored continuously by a dedicated veterinary nurse using ECG, capnography, blood pressure, SpO2, and temperature telemetry.',
  },
  {
    id: 'faq-5',
    group: 'Preventive Care',
    question: 'How often does my dog or cat need a wellness exam?',
    answer:
      'Healthy adult dogs and cats benefit from comprehensive annual physical exams, while senior companions (typically age 7 and older) thrive with gentle check-ins every six months to stay ahead of subtle metabolic or joint changes.',
  },
  {
    id: 'faq-6',
    group: 'Urgent Care',
    question: 'What should I do if my pet needs urgent attention during clinic hours?',
    answer:
      'Please call our urgent triage line at (503) 555-0199 before departing. Our nursing team will evaluate symptoms over the phone and prepare our stabilization bay for immediate arrival.',
  },
];
