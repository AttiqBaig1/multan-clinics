/** Ready-made H1 headlines per clinic niche, shown as one-click options in the dashboard.
 *  {city} is replaced with the clinic's city (default Multan). Designs add "with <doctor>" after it. */
export const H1_OPTIONS: Record<string, string[]> = {
  dental: [
    'Painless Dental Care, Implants & Braces in {city}',
    '{city}\'s Trusted Dental Clinic for Implants & Smile Design',
    'Root Canal, Teeth Whitening & Braces in {city}',
    'Modern Dental Implants & Cosmetic Dentistry in {city}',
    'Family Dentist in {city}: Checkups, Fillings & Kids Dentistry',
  ],
  skin: [
    'Advanced Skin, Hair & Laser Treatments in {city}',
    'Hydrafacial, Acne Scar & Pigmentation Treatment in {city}',
    'Laser Hair Removal & Skin Rejuvenation in {city}',
    '{city}\'s Trusted Dermatologist for Acne, Melasma & Hair Fall',
    'PRP, Botox, Fillers & Glowing Skin Treatments in {city}',
  ],
  eye: [
    'LASIK, Cataract & Complete Eye Care in {city}',
    'No-Stitch Cataract Surgery & Lens Implants in {city}',
    'Blade-Free LASIK: Freedom from Glasses in {city}',
    '{city}\'s Trusted Eye Specialist for Retina, Glaucoma & Squint',
    'Computerised Eye Testing & Children\'s Eye Care in {city}',
  ],
  ortho: [
    'Knee Replacement, Spine & Fracture Care in {city}',
    'Joint Pain, Arthritis & Sports Injury Treatment in {city}',
    '{city}\'s Trusted Orthopedic Surgeon for Hip & Knee Replacement',
    'Keyhole Knee Surgery & Ligament Repair in {city}',
    'Back Pain, Slipped Disc & Spine Surgery in {city}',
  ],
  cardio: [
    'Complete Heart Care: ECG, Echo & Angiography in {city}',
    '{city}\'s Trusted Cardiologist for Chest Pain & Blood Pressure',
    'Angioplasty, Stents & Heart Checkups in {city}',
    'Hypertension, Cholesterol & Heart Failure Treatment in {city}',
    'Same-Day ECG, Echo & Stress Test in {city}',
  ],
  peds: [
    'Expert Child Care, Vaccination & Newborn Care in {city}',
    '{city}\'s Trusted Child Specialist for Fever, Cough & Growth',
    'Complete Vaccination & Well-Baby Checkups in {city}',
    'Newborn, Jaundice & Nursery (NICU) Care in {city}',
    'Kids\' Asthma, Allergy & Nutrition Clinic in {city}',
  ],
  gynae: [
    'Safe Pregnancy, Delivery & Fertility Care in {city}',
    '{city}\'s Trusted Gynaecologist for Normal & C-Section Delivery',
    'Infertility, PCOS & IVF Guidance in {city}',
    'Antenatal Checkups, Ultrasound & Maternity Care in {city}',
    'Women\'s Health: Periods, PCOS & Menopause Care in {city}',
  ],
  physio: [
    'Back, Neck & Joint Pain Physiotherapy in {city}',
    'Stroke, Paralysis & Spine Rehabilitation in {city}',
    '{city}\'s Trusted Physiotherapist for Sports Injuries',
    'Post-Surgery Rehab & Knee Pain Therapy in {city}',
    'Home Physiotherapy & Pain Relief Sessions in {city}',
  ],
  general: [
    'Family Doctor, Diabetes & Blood Pressure Care in {city}',
    '{city}\'s Trusted Physician for Fever, Infections & Checkups',
    'Diabetes, Thyroid & Cholesterol Clinic in {city}',
    'Complete Health Checkups & Lab Tests in {city}',
    'Same-Day Doctor Visits for the Whole Family in {city}',
  ],
  pet: [
    'Complete Pet Care, Vaccination & Surgery in {city}',
    '{city}\'s Trusted Vet for Dogs, Cats & Birds',
    'Pet Vaccination, Deworming & Health Checkups in {city}',
    'Pet Surgery, Dental Care & Grooming in {city}',
    'Emergency Vet Care & Pet Diagnostics in {city}',
  ],
};

export const h1OptionsFor = (niche: string, city?: string): string[] =>
  (H1_OPTIONS[niche] || H1_OPTIONS.general).map(t => t.replace(/\{city\}/g, (city || '').trim() || 'Multan'));
