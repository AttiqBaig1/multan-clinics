/** One-click H1 headlines for the clinic dashboard, in six styles (Top, Experienced, Trusted, Qualified, Speciality, Mixed).
 *  Placeholders are filled per niche; {city} defaults to Multan. Designs add "with <doctor>" after the headline. */
type Vocab = { spec: string; pro: string; senior: string; prof: string; qual: string; care: string; svc: string; top2: string };

const V: Record<string, Vocab> = {
  eye:     { spec: 'Eye Specialist', pro: 'Eye Surgeon', senior: 'Senior Consultant Ophthalmologist', prof: 'Eye Surgery', qual: 'FCPS', care: 'Eye Care', svc: 'LASIK, Cataract & Retina', top2: 'LASIK & Cataract' },
  dental:  { spec: 'Dentist', pro: 'Dental Surgeon', senior: 'Senior Consultant Dental Surgeon', prof: 'Dental Surgery', qual: 'FCPS', care: 'Dental Care', svc: 'Implants, Braces & Root Canal', top2: 'Implants & Braces' },
  skin:    { spec: 'Dermatologist', pro: 'Skin Specialist', senior: 'Senior Consultant Dermatologist', prof: 'Dermatology', qual: 'FCPS', care: 'Skin Care', svc: 'Acne, Laser & Hydrafacial', top2: 'Acne & Laser' },
  ortho:   { spec: 'Orthopedic Surgeon', pro: 'Bone & Joint Surgeon', senior: 'Senior Consultant Orthopedic Surgeon', prof: 'Orthopedic Surgery', qual: 'FCPS', care: 'Bone & Joint Care', svc: 'Knee Replacement, Spine & Fracture', top2: 'Knee & Spine' },
  cardio:  { spec: 'Cardiologist', pro: 'Heart Specialist', senior: 'Senior Consultant Cardiologist', prof: 'Cardiology', qual: 'FCPS', care: 'Heart Care', svc: 'ECG, Echo & Angiography', top2: 'Heart Checkups & Angiography' },
  peds:    { spec: 'Child Specialist', pro: 'Paediatrician', senior: 'Senior Consultant Paediatrician', prof: 'Paediatrics', qual: 'FCPS', care: 'Child Care', svc: 'Vaccination, Newborn & Child Care', top2: 'Vaccination & Newborn Care' },
  gynae:   { spec: 'Gynaecologist', pro: 'Gynae & Obstetrics Surgeon', senior: 'Senior Consultant Gynaecologist', prof: 'Gynaecology', qual: 'FCPS', care: "Women's Health Care", svc: 'Pregnancy, Delivery & Fertility', top2: 'Pregnancy & Fertility' },
  physio:  { spec: 'Physiotherapist', pro: 'Rehab Specialist', senior: 'Senior Consultant Physiotherapist', prof: 'Physiotherapy', qual: 'DPT', care: 'Physiotherapy', svc: 'Back Pain, Stroke & Sports Injury', top2: 'Back & Joint Pain' },
  general: { spec: 'Family Physician', pro: 'General Physician', senior: 'Senior Consultant Physician', prof: 'Medicine', qual: 'FCPS', care: 'Family Health Care', svc: 'Diabetes, Blood Pressure & Family Health', top2: 'Diabetes & Blood Pressure' },
  pet:     { spec: 'Vet', pro: 'Veterinary Surgeon', senior: 'Senior Veterinary Consultant', prof: 'Veterinary Medicine', qual: 'DVM', care: 'Pet Care', svc: 'Pet Vaccination, Surgery & Grooming', top2: 'Dogs, Cats & Birds' },
};

const TEMPLATES = [
  // A: Number 1 / Top
  '#1 {spec} in {city}',
  '#1 {spec} in {city} for {top2}',
  "{city}'s Top-Rated {pro}",
  // B: Experienced
  'Experienced {spec} in {city} with 15+ Years of Practice',
  "{city}'s Most Experienced {pro}",
  '20 Years of Trusted {care} in {city}',
  // C: Trusted
  "{city}'s Most Trusted {spec}",
  'Trusted by 10,000+ Patients in {city}',
  "The {spec} {city}'s Families Trust",
  // D: Qualification / Senior
  '{qual} Qualified {pro} in {city}',
  '{senior} in {city}',
  'Professor of {prof}, Now Seeing Patients in {city}',
  // E: Speciality
  '{svc} Specialist in {city}',
  'Expert {svc} Treatment in {city}',
  // F: Mixed
  '#1 Experienced {spec} in {city}',
  "{city}'s Leading {qual} {spec} for {top2}",
  'Top {pro} in {city}: {top2} Experts',
];

export const h1OptionsFor = (niche: string, city?: string): string[] => {
  const v = V[niche] || V.general;
  const c = (city || '').trim() || 'Multan';
  return TEMPLATES.map(t => t.replace(/\{(\w+)\}/g, (_, k: string) => (k === 'city' ? c : (v as Record<string, string>)[k] ?? '')));
};
