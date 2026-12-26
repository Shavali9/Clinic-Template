/* Content, content schema, themes and the 10 templates. */
'use strict';

const BOOK = 'https://www.linqmd.com/appointment/';
const IMG = 'assets/';

/* Defaults taken from the existing Chirayu template. All variations of a
   category share one content object, so switching variation keeps content. */
const CONTENT = {
  header: {
    name: 'Chirayu Multi-Speciality Clinic', logo: IMG + 'logo.webp',
    phone: '+91 96633 58193', cta: 'Book Appointment', ctaLink: '#doctors',
    links: [['About', '#about'], ['Specialities', '#specialities'], ['Doctors', '#doctors'], ['Services', '#services'], ['Gallery', '#gallery'], ['News', '#news'], ['FAQ', '#faqs'], ['Contact', '#location']].map(([label, url]) => ({ label, url }))
  },
  hero: {
    subheading: 'Providing complete healthcare · Kasturi Nagar, Bengaluru',
    heading: 'Complete healthcare for your family, close to home.',
    description: "From a child's first vaccination to long-term diabetes care, Chirayu brings paediatrics, allergy, ENT and counselling under one roof.",
    cta: 'Book a Visit', ctaLink: '#doctors', cta2: 'Explore Services', cta2Link: '#services',
    note: 'Open Monday to Saturday, 10 am to 8 pm.',
    image: IMG + 'banner.jpg', image2: IMG + 'dr-balachandra.webp'
  },
  about: {
    subheading: 'About the clinic', heading: 'Care for your family, close to home.',
    description: 'Chirayu Multi-Speciality Clinic is in Kasturi Nagar, Bengaluru, on 2nd Main Road above Karnataka Bank. Paediatrics, allergy and asthma, ENT, diabetes care and counselling are all available here, along with vaccination and tests done at the clinic.',
    cta: 'Meet our doctors', ctaLink: '#doctors', image: IMG + 'banner-mobile.jpg',
    items: [
      { title: 'Children and adults', description: 'Vaccination and consultations for both.', stat: '10+', year: 'Step 1' },
      { title: 'Tests on site', description: 'Allergy skin prick test, spirometry and FOT.', stat: '14', year: 'Step 2' },
      { title: 'Counselling support', description: 'For children, adolescents and adults.', stat: '6', year: 'Step 3' }
    ]
  },
  gallery: {
    subheading: 'Gallery', heading: 'Inside the clinic.', description: 'A look around before you visit.',
    items: [[IMG + 'banner.jpg', 'Reception'], ['', 'Waiting area'], [IMG + 'banner-mobile.jpg', 'Front desk'], ['', 'Consultation room'], ['', 'Paediatric room'], ['', 'Testing room']].map(([image, title]) => ({ image, title }))
  },
  specialities: {
    subheading: 'Specialities', heading: 'Care for the whole family, under one roof.',
    description: 'Choose a speciality to see who treats it.',
    items: [
      ['Pediatrics', 'baby', 'Dr. Balachandra BV', 'Children'], ['ENT', 'ear', 'Dr. Arathi Karat', 'Adults'],
      ['Allergy and Asthma', 'wind', 'Dr. Balachandra BV, Dr. Arathi Karat', 'Children'], ['General Medicine', 'stethoscope', 'Dr. Santosh Kumar PK', 'Adults'],
      ['Diabetology', 'droplet', 'Dr. Santosh Kumar PK', 'Adults'], ['Psychology and Counselling', 'brain', 'Ms. Sindhu Prasad', 'Mind']
    ].map(([title, icon, description, group]) => ({ title, icon, description, group, image: '', link: '#doctors' }))
  },
  doctors: {
    subheading: 'Our doctors', heading: 'Skilled professionals. A caring team.',
    description: "Timings for each doctor. Booking opens on the clinic's booking page.", cta: 'Book',
    items: [
      { name: 'Dr. Balachandra BV', image: IMG + 'dr-balachandra.webp', speciality: 'Paediatrics and Allergy', qualification: '', experience: '', description: 'Consultant Paediatrician and Allergy Asthma Specialist. Mon to Sat, 10:00 am to 1:30 pm.', link: BOOK + 'balachandra-bv/chirayu-multispeciality-clinic-kasturi-nagar' },
      { name: 'Dr. Arathi Karat', image: IMG + 'dr-arathi-karat.jpg', speciality: 'ENT and Allergy', qualification: '', experience: '', description: 'Consultant ENT Specialist and Allergy Expert. Mon to Sat, 10:30 am to 1:00 pm.', link: BOOK + 'arathi-karat/chirayu-multispeciality-clinic-kasturi-nagar' },
      { name: 'Dr. Santosh Kumar PK', image: IMG + 'dr-santosh-kumar.jpg', speciality: 'Cardio-Diabetology', qualification: '', experience: '', description: 'Consultant Physician and Cardio-Diabetologist. Mon to Sat, 6:00 to 8:00 pm.', link: BOOK + 'santosh-kumar-pk/chirayu-multispeciality-clinic-kasturi-nagar' },
      { name: 'Ms. Sindhu Prasad', image: IMG + 'ms-sindhu-prasad.jpg', speciality: 'Psychology', qualification: '', experience: '', description: 'Counselling Psychologist and Therapist. Mon, Tue, Fri, Sat.', link: 'https://www.linqmd.com/specialist/psychologist/appointment/sindhu-prasad/chirayu-multispeciality-clinic-kasturi-nagar' }
    ]
  },
  services: {
    subheading: 'Our services', heading: 'Tests and treatments, done at the clinic.',
    description: 'Ask the front desk which of these needs an appointment.', cta: 'Enquire', ctaLink: '#location',
    items: [
      ['Paediatric Vaccination', 'syringe', 'Vaccination'], ['Adult Vaccination', 'shield', 'Vaccination'], ['Allergy Test (Skin Prick)', 'flask', 'Tests'],
      ['Spirometry', 'wind', 'Tests'], ['Diabetes Care', 'droplet', 'Care'], ['Nasal Endoscopy', 'ear', 'Care']
    ].map(([title, icon, group]) => ({ title, icon, group, description: 'Available at the clinic.', image: '' }))
  },
  news: {
    subheading: 'News and articles', heading: 'Latest news & articles.', description: 'Written by the clinic.', cta: 'Read more',
    items: [
      ['The link between thyroid disorders and heart health', 'news-thyroid-heart.jpg', 'Many patients are unaware of the connection between thyroid function and heart health.', 'the-link-between-thyroid-disorders-and-heart-health'],
      ['Is blurry vision a sign of a retinal disease?', 'news-blurry-vision.jpg', 'Blurry vision is one of the most common eye complaints.', 'is-blurry-vision-a-sign-of-a-retinal-disease'],
      ['How allergic rhinitis affects your daily life', 'news-allergic-rhinitis.png', 'Allergic rhinitis is often brushed off as a simple allergy.', 'the-hidden-burden-how-allergic-rhinitis-affects-your-daily-life']
    ].map(([title, img, description, slug]) => ({ title, image: IMG + img, description, date: '02 April 2025', link: 'https://www.linqmd.com/clinics/chirayu-multispeciality-clinic/blog/' + slug }))
  },
  testimonials: {
    subheading: 'Patient testimonials', heading: 'What patients say.', description: '',
    items: [
      { name: 'Jayanthi Raghunath', note: 'Parent', video: '', image: '', quote: "I'm very particular about the doctor I take my child to. After consulting Dr. Balachandra, I can say he is definitely good. He understands the need and gives guidance." },
      { name: 'Dinesh Manickam', note: 'Visited for Allergic Reaction', video: '', image: '', quote: 'I have been visiting Dr. Balachandra for my twin kids for the last 7 years. My kids have shown excellent improvement. He listens carefully and explains the cause.' },
      { name: 'Suma Sandeep', note: 'Visited for Cough', video: '', image: '', quote: 'From my first consultation, the doctor understood my condition and treated it from the root cause. The clinic maintains high standards of hygiene and professionalism.' }
    ]
  },
  faqs: {
    subheading: 'Questions', heading: 'Answers to common questions.', description: "Didn't find your answer? Talk to the front desk.",
    cta: 'Contact us', ctaLink: '#location',
    items: [
      ['Where is the clinic, and is parking available?', 'No 303, Nikith Arcade, 2nd Main Rd, above Karnataka Bank, Kasturi Nagar, Bengaluru 560043. Limited parking is available near the clinic.', 'Visiting'],
      ['Do you accept health insurance?', 'We accept select health insurance plans. Please check with our front desk before your visit.', 'Insurance'],
      ['Which specialities are available?', 'General Medicine, Pediatrics, ENT, Allergy and Asthma, Diabetology, Endocrinology and Ophthalmology.', 'Visiting'],
      ['Do I need an appointment?', 'Walk-ins are welcome, but we recommend booking to avoid waiting.', 'Appointment'],
      ['What are the operating hours?', 'Monday to Saturday, 10:00 AM to 8:00 PM.', 'Appointment']
    ].map(([title, description, group]) => ({ title, description, group }))
  },
  location: {
    subheading: 'Visit us', heading: 'A welcoming space for your next visit.',
    description: 'Monday to Saturday, 10:00 am to 8:00 pm. Sunday closed.',
    cta: 'Get directions', ctaLink: 'https://www.google.com/maps/search/?api=1&query=Chirayu+Multi-Speciality+Clinic+Kasturi+Nagar',
    mapQuery: 'Chirayu Multi-Speciality Clinic, Kasturi Nagar, Bengaluru',
    items: [
      { title: 'Kasturi Nagar', address: 'No 303, Nikith Arcade, 2nd Main Rd, above Karnataka Bank, Kasturi Nagar, Bengaluru 560043', phone: '+91 96633 58193', hours: 'Mon to Sat, 10 am to 8 pm' },
      { title: 'Second branch', address: 'Add branch address', phone: 'Add phone number', hours: 'Add timings' }
    ]
  },
  footer: {
    name: 'Chirayu Multi-Speciality Clinic', logo: IMG + 'logo.webp',
    heading: 'Need to see a doctor? We are here.', description: 'Complete healthcare for your family in Kasturi Nagar, Bengaluru.',
    cta: 'Call the clinic', ctaLink: 'tel:+919663358193', phone: '+91 96633 58193',
    address: 'No 303, Nikith Arcade, above Karnataka Bank, Kasturi Nagar, Bengaluru 560043', hours: 'Mon to Sat, 10 am to 8 pm',
    copyright: '© Chirayu Multi-Speciality Clinic',
    links: [['About', '#about'], ['Doctors', '#doctors'], ['Services', '#services'], ['Contact', '#location']].map(([label, url]) => ({ label, url })),
    social: [['Facebook', ''], ['Instagram', ''], ['YouTube', '']].map(([label, url]) => ({ label, url }))
  }
};

const CATS = [
  ['header', 'Header', ['Logo left, links centre', 'Centred logo', 'Contact top bar']],
  ['hero', 'Hero Section', ['Split: text and image', 'Full-width banner', 'Centred hero', 'Doctor-focused', 'Asymmetric overlap']],
  ['about', 'About Section', ['Image left', 'Content left', 'Full-width story', 'With statistics', 'Timeline']],
  ['gallery', 'Gallery', ['Masonry', 'Grid', 'Carousel', 'Featured and thumbnails', 'Full-width strips']],
  ['specialities', 'Specialities', ['Icon grid', 'Image cards', 'Horizontal scroll', 'Asymmetric', 'By category']],
  ['doctors', 'Our Doctors', ['Profile grid', 'Carousel', 'Featured doctor', 'Cards with booking', 'Detailed profiles']],
  ['services', 'Our Services', ['Icon grid', 'Image cards', 'Alternating rows', 'Carousel', 'Categorised']],
  ['news', 'News & Articles', ['Three columns', 'Featured and side list', 'Carousel', 'Magazine', 'Minimal list']],
  ['testimonials', 'Patient Testimonials', ['Cards', 'Carousel', 'Video stories', 'Featured story', 'Minimal quotes']],
  ['faqs', 'FAQs', ['Accordion', 'Two columns', 'Categorised', 'Searchable', 'With contact panel']],
  ['location', 'Location / Contact', ['Map and details', 'Map and form', 'Multiple branches', 'Location cards', 'Full-width map']],
  ['footer', 'Footer', ['Multi-column', 'Minimal', 'Corporate', 'Newsletter', 'Contact and social']]
];
const catName = id => CATS.find(c => c[0] === id)[1];

const FONTS = {
  Inter: "'Inter Local', system-ui, sans-serif",
  'Inter Tight': "'Inter Tight Local', system-ui, sans-serif",
  Georgia: "Georgia, 'Times New Roman', serif",
  Palatino: "'Iowan Old Style', 'Palatino Linotype', Palatino, serif",
  Avenir: "'Avenir Next', Avenir, 'Segoe UI', sans-serif",
  Rounded: "ui-rounded, 'SF Pro Rounded', 'Trebuchet MS', sans-serif",
  Charter: "Charter, 'Bitstream Charter', Cambria, serif",
  Helvetica: "'Helvetica Neue', Helvetica, Arial, sans-serif",
  Didot: "Didot, 'Bodoni 72', Georgia, serif",
  Optima: "Optima, Candara, 'Segoe UI', sans-serif"
};

/* theme: [primary, accent, tint, ink, headFont, bodyFont, radius, buttonRadius] */
const T = (id, name, note, th, layout, content) => ({
  id, name, note, content: content || {},
  theme: { primary: th[0], accent: th[1], tint: th[2], ink: th[3], head: th[4], body: th[5], radius: th[6], btnRadius: th[7] },
  layout: layout.split(' ').map(x => { const [c, v] = x.split(':'); return [c, +v - 1]; })
});

const sample = (name, what, specs, services) => ({
  header: { name, logo: '', phone: '+91 00000 00000' },
  hero: { subheading: what, heading: what === 'Dental care' ? 'Healthy smiles, gentle dental care.' : 'Accurate tests, clear reports.', description: 'Sample text. Replace with your clinic introduction.', image: '', image2: '', note: 'Add your opening hours.' },
  about: { heading: 'About ' + name, description: 'Sample text. Replace with your clinic story.', image: '' },
  specialities: { items: specs.map(([title, icon]) => ({ title, icon, description: 'Add a short description.', group: what, image: '', link: '#doctors' })) },
  services: { items: services.map(([title, icon]) => ({ title, icon, group: what, description: 'Add a short description.', image: '' })) },
  doctors: { items: [1, 2, 3].map(n => ({ name: 'Doctor name ' + n, image: '', speciality: 'Speciality', qualification: 'Qualification', experience: 'Experience', description: 'Add a short profile.', link: '' })) },
  news: { items: [1, 2, 3].map(n => ({ title: 'Article title ' + n, image: '', description: 'Add a summary.', date: 'Date', link: '' })) },
  testimonials: { items: [1, 2, 3].map(n => ({ name: 'Patient name ' + n, note: '', video: '', image: '', quote: 'Add a real patient quote, with consent.' })) },
  faqs: { items: [{ title: 'Do I need an appointment?', description: 'Add your answer.', group: 'Appointment' }, { title: 'Do you accept insurance?', description: 'Add your answer.', group: 'Insurance' }] },
  location: { mapQuery: 'Bengaluru', ctaLink: '', items: [{ title: 'Main branch', address: 'Add address', phone: '+91 00000 00000', hours: 'Add timings' }] },
  footer: { name, logo: '', phone: '+91 00000 00000', address: 'Add address', hours: 'Add timings', description: 'Sample footer text.', ctaLink: '', copyright: '© ' + name }
});

const TEMPLATES = [
  T('modern', 'Modern Healthcare', 'Clean, minimal, contemporary.', ['#035193', '#8cc63f', '#f0f5f9', '#011f38', 'Inter Tight', 'Inter', 14, 40],
    'header:1 hero:1 about:1 specialities:1 doctors:1 services:1 gallery:2 testimonials:1 news:1 faqs:1 location:1 footer:1'),
  T('premium', 'Premium Clinic', 'Elegant and sophisticated.', ['#1f2a2e', '#a8895b', '#f6f2ec', '#1b1b1b', 'Didot', 'Optima', 0, 0],
    'header:2 hero:2 about:3 doctors:3 specialities:4 services:3 gallery:5 testimonials:4 news:4 faqs:2 location:5 footer:2'),
  T('hospital', 'Multi-Speciality Hospital', 'Structured, information rich.', ['#0b3d6e', '#d6343b', '#eef2f7', '#10233a', 'Helvetica', 'Helvetica', 6, 6],
    'header:3 hero:4 specialities:5 about:4 doctors:4 services:5 news:2 gallery:4 testimonials:2 faqs:3 location:3 footer:3'),
  T('family', 'Family Healthcare', 'Friendly and approachable.', ['#d9622b', '#1f8a70', '#fff4ea', '#3a2416', 'Rounded', 'Avenir', 26, 40],
    'header:1 hero:5 specialities:2 about:2 services:2 doctors:2 gallery:1 testimonials:1 faqs:1 news:3 location:2 footer:5'),
  T('specialist', 'Specialist Clinic', 'Doctor and speciality first.', ['#3d2c8d', '#e0a100', '#f4f2fb', '#1d1640', 'Charter', 'Inter', 10, 8],
    'header:1 hero:4 doctors:5 specialities:3 about:5 services:3 testimonials:4 news:5 faqs:5 gallery:3 location:1 footer:4'),
  T('dental', 'Dental Clinic', 'Modern dental design.', ['#0e7c86', '#ff7a59', '#ecfbfb', '#063a40', 'Avenir', 'Avenir', 20, 40],
    'header:1 hero:1 services:2 about:4 doctors:4 gallery:4 testimonials:2 faqs:2 location:4 footer:4',
    sample('Sample Dental Clinic', 'Dental care', [['General Dentistry', 'shield'], ['Orthodontics', 'smile'], ['Implants', 'gem']], [['Cleaning', 'shield'], ['Root Canal', 'activity'], ['Braces', 'smile'], ['Whitening', 'gem']])),
  T('diagnostic', 'Diagnostic Centre', 'Technology driven.', ['#101a3a', '#00a6fb', '#eef4ff', '#0a1028', 'Inter Tight', 'Inter', 4, 4],
    'header:3 hero:3 services:5 specialities:3 about:4 gallery:2 news:5 faqs:4 location:3 footer:3',
    sample('Sample Diagnostic Centre', 'Diagnostics', [['Pathology', 'flask'], ['Imaging', 'scan'], ['Cardiology', 'activity']], [['Blood Tests', 'droplet'], ['X-Ray', 'scan'], ['ECG', 'activity'], ['Lung Function', 'wind']])),
  T('wellness', 'Wellness Clinic', 'Calm and wellness oriented.', ['#4a6b57', '#c98d6b', '#f3f1ea', '#22332a', 'Palatino', 'Optima', 40, 40],
    'header:2 hero:3 about:3 services:3 gallery:5 specialities:4 testimonials:5 doctors:2 faqs:5 location:5 footer:2'),
  T('corporate', 'Corporate Healthcare', 'Professional hospital site.', ['#002b5c', '#007a5a', '#f2f4f6', '#0d1b2a', 'Georgia', 'Helvetica', 2, 2],
    'header:3 hero:2 about:4 specialities:1 services:1 doctors:1 news:4 testimonials:1 faqs:3 gallery:2 location:3 footer:3'),
  T('minimal', 'Minimal Clinic', 'Simple, conversion focused.', ['#111111', '#2f7d32', '#f7f7f5', '#111111', 'Helvetica', 'Inter', 8, 8],
    'header:1 hero:3 services:1 doctors:4 testimonials:5 faqs:1 location:2 footer:2')
];
