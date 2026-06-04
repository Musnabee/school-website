/* ============================================================
   SEBRA WEBSITES — CLINIC TEMPLATE CONFIG  (Starter Plan · 5 pages)
   ------------------------------------------------------------
   Fill in every value below. Do NOT edit any HTML files.
   Set any optional value to null to hide that element.
   ============================================================ */

const CLIENT = {

  /* ── Identity ── */
  name:         "Medipoint Clinic",
  shortName:    "Medipoint",
  logo:         "assets/images/logo.png",
  favicon:      "assets/images/favicon.png",

  /* ── Colors ── */
  primaryColor: "#0d2d6e",
  accentColor:  "#c9a84c",
  lightBg:      "#f5f7fb",

  /* ── Contact ── */
  phone:        "080 1234 5678",
  email:        "info@medipointclinic.ng",
  whatsapp:     "2348012345678",
  address:      "14 Hospital Road, GRA, Kaduna",

  /* ── Hero ── */
  heroImage:    "assets/images/hero.jpg",
  heroHeading:  "Professional Healthcare for the Whole Family",
  heroSubtext:  "Quality medical care, experienced doctors, and a welcoming environment — right in the heart of Kaduna.",
  heroCTA:      "Book an Appointment",
  heroCTALink:  "appointments.html",

  /* ── About ── */
  founded:      "2008",
  about:        "Medipoint Clinic is a modern primary healthcare facility serving the Kaduna community since 2008. We provide compassionate, evidence-based care to patients of all ages — from newborns to the elderly.",
  mission:      "To deliver accessible, high-quality healthcare that improves the wellbeing of every patient we serve.",
  vision:       "To be the most trusted clinic for primary and preventive healthcare in Kaduna State.",
  aboutImage:   "assets/images/about.jpg",

  /* ── Stats ── */
  stats: [
    { value: "5,000+", label: "Patients Served"     },
    { value: "16",     label: "Years of Practice"   },
    { value: "12",     label: "Qualified Staff"     },
    { value: "97%",    label: "Patient Satisfaction" },
  ],

  /* ── Services ── */
  services: [
    { icon: "fa-solid fa-stethoscope", name: "General Consultation",  desc: "Diagnosis and treatment of common illnesses, follow-up care, and referrals to specialists when needed." },
    { icon: "fa-solid fa-pills", name: "Pharmacy",              desc: "On-site pharmacy dispensing prescription and over-the-counter medications with professional advice." },
    { icon: "fa-solid fa-vials", name: "Laboratory Services",   desc: "In-house diagnostic testing including blood panels, malaria RDT, urinalysis, pregnancy tests, and more." },
    { icon: "fa-solid fa-baby", name: "Antenatal Care",        desc: "Comprehensive prenatal check-ups, monitoring, and health education for expectant mothers." },
    { icon: "fa-solid fa-syringe", name: "Immunisation",          desc: "Full childhood and adult vaccination programmes aligned with the Nigerian immunisation schedule." },
    { icon: "fa-solid fa-kit-medical", name: "Minor Procedures",      desc: "Wound care, suturing, abscess drainage, and other minor surgical procedures performed in-clinic." },
  ],

  /* ── Why Choose Us (features) ── */
  features: [
    { icon: "fa-solid fa-user-doctor", title: "MDCN-Registered Doctors",  desc: "All our doctors hold full MDCN registration and bring hands-on clinical experience to every consultation." },
    { icon: "fa-regular fa-clock",  title: "Extended Opening Hours",    desc: "Open Monday to Saturday with evening slots available — because illness doesn't keep office hours." },
    { icon: "fa-solid fa-flask",  title: "In-House Laboratory",       desc: "Fast diagnostic results from our on-site lab — no waiting days for routine tests." },
    { icon: "fa-solid fa-pills",  title: "On-Site Pharmacy",          desc: "Prescriptions filled immediately after your consultation with no need to go elsewhere." },
    { icon: "fa-solid fa-credit-card",  title: "Flexible Payment",          desc: "We accept cash, bank transfer, and major HMO cards. Transparent pricing, no hidden fees." },
    { icon: "fa-solid fa-square-parking",  title: "Free Parking",              desc: "Secure, free on-site parking for all patients and visitors at our facility." },
  ],

  /* ── Appointments ── */
  appointmentSteps: [
    "Call or send a WhatsApp message to our front desk to book your preferred date and time.",
    "Give your name, phone number, and the reason for your visit when booking.",
    "Arrive 10 minutes before your appointment time with any previous medical records or test results.",
    "See the doctor, receive your treatment plan, and fill your prescription at our on-site pharmacy if needed.",
  ],
  openingHours: [
    { day: "Monday – Friday", hours: "8:00am – 7:00pm"  },
    { day: "Saturday",        hours: "9:00am – 3:00pm"  },
    { day: "Sunday",          hours: "Closed"            },
    { day: "Public Holidays", hours: "10:00am – 1:00pm" },
  ],
  acceptsWalkIns: true,

  /* ── Social ── */
  facebook:  "https://facebook.com/medipointclinic",
  instagram: "https://instagram.com/medipointclinic",
  twitter:   null,
  youtube:   null,

  /* ── SEO ── */
  metaTitle: "Medipoint Clinic | Primary Healthcare in Kaduna",
  metaDesc:  "Medipoint Clinic — quality general consultation, pharmacy, and laboratory services in Kaduna. Book an appointment today.",

  /* ── Footer ── */
  footerTagline: "Caring for Kaduna since 2008.",
  copyrightYear: "2025",

};
