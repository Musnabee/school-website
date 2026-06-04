/* ============================================================
   SEBRA WEBSITES — SCHOOL TEMPLATE CONFIG
   Standard Plan (8 pages)
   ------------------------------------------------------------
   Fill in every value below. Do NOT edit any HTML files.
   Set any optional value to null to hide that element.
   ============================================================ */

const CLIENT = {

  /* ── Identity ── */
  name:          "Bright Minds Academy",
  shortName:     "BMA",                          // used in navbar on mobile
  tagline:       "Shaping Tomorrow's Leaders",
  logo:          "assets/images/logo.png",        // recommended: PNG, transparent bg, min 200px wide
  favicon:       "assets/images/favicon.png",     // 32×32 or 64×64 PNG

  /* ── Colors ── */
  primaryColor:  "#0d2d6e",   // navy — navbar, headings, buttons
  accentColor:   "#c9a84c",   // gold — highlights, badges, underlines
  lightBg:       "#f5f7fb",   // section alternating background

  /* ── Contact ── */
  phone:         "080 1234 5678",
  email:         "info@brightmindsacademy.com.ng",
  whatsapp:      "2348012345678",   // international format, no + or spaces
  address:       "12 School Road, GRA, Kaduna",
  mapEmbed:      "https://www.google.com/maps/embed?pb=!1m18...",  // paste full Google Maps embed src here

  /* ── Hero section ── */
  heroImage:     "assets/images/hero.jpg",        // recommended: 1600×900px, well-lit school photo
  heroHeading:   "Where Every Child Thrives",
  heroSubtext:   "Providing quality nursery and primary education in the heart of Kaduna since 2010.",
  heroCTA:       "Apply for Admission",           // button text
  heroCTALink:   "admissions.html",               // button destination

  /* ── About ── */
  founded:       "2010",
  about:         "Bright Minds Academy is a leading nursery and primary school committed to academic excellence, character development, and a safe learning environment for children aged 3 to 12.",
  mission:       "To nurture curious, confident, and compassionate learners who are prepared for the world.",
  vision:        "To be the most trusted school for early childhood and primary education in Kaduna State.",
  aboutImage:    "assets/images/about.jpg",       // recommended: 800×600px, classroom or school grounds

  /* ── Stats (homepage) ── */
  stats: [
    { value: "500+", label: "Students Enrolled" },
    { value: "35",   label: "Qualified Teachers" },
    { value: "15",   label: "Years of Excellence" },
    { value: "98%",  label: "Parent Satisfaction" },
  ],

  /* ── Academics — class levels ── */
  classes: [
    { name: "Creche",        age: "Ages 0–2",  desc: "A safe, nurturing space for our youngest learners with trained caregivers." },
    { name: "Nursery 1 & 2", age: "Ages 3–4",  desc: "Play-based learning that builds language, motor skills, and social confidence." },
    { name: "Pre-Primary",   age: "Ages 5–6",  desc: "Structured introduction to literacy, numeracy, and foundational subjects." },
    { name: "Primary 1–3",   age: "Ages 6–9",  desc: "Core subjects with hands-on activities, building strong academic habits." },
    { name: "Primary 4–6",   age: "Ages 9–12", desc: "Advanced curriculum preparing pupils for secondary school entrance exams." },
  ],

  /* ── Why choose us (homepage features) ── */
  features: [
    { icon: '<i class="fa-solid fa-school"></i>',          title: "Modern Facilities",    desc: "Fully equipped classrooms, computer lab, and a safe outdoor play area." },
    { icon: '<i class="fa-solid fa-chalkboard-user"></i>', title: "Experienced Teachers", desc: "All teachers are NCE/B.Ed qualified with ongoing professional development." },
    { icon: '<i class="fa-solid fa-book"></i>',            title: "Broad Curriculum",     desc: "Nigerian national curriculum enriched with STEM, arts, and ICT." },
    { icon: '<i class="fa-solid fa-lock"></i>',            title: "Safe Environment",     desc: "24/7 security, CCTV coverage, and strict child protection policies." },
    { icon: '<i class="fa-solid fa-utensils"></i>',        title: "School Feeding",       desc: "Nutritious daily meals prepared on-site by our catering team." },
    { icon: '<i class="fa-solid fa-trophy"></i>',          title: "Proven Results",       desc: "Consistent top performers in Common Entrance and state competitions." },
  ],

  /* ── Admissions ── */
  admissionsOpen:    true,                        // set false to show "closed" message
  admissionsSession: "2025/2026",
  admissionsSteps: [
    "Download or collect the application form from the school office.",
    "Complete the form and attach a passport photograph and birth certificate.",
    "Submit the form with the non-refundable application fee of ₦5,000.",
    "Attend the entrance assessment scheduled after submission.",
    "Receive your admission letter within 5 working days.",
  ],
  applicationFee:    "₦5,000",
  admissionsContact: "Call 080 1234 5678 or send a WhatsApp message to begin.",

  /* ── News & announcements (standard plan — 3 items max) ── */
  news: [
    {
      date:    "May 2025",
      title:   "2025 Inter-House Sports Results",
      excerpt: "Blue House clinched the overall trophy at this year's exciting inter-house sports day. Read about the highlights.",
    },
    {
      date:    "April 2025",
      title:   "Admission Now Open for 2025/2026",
      excerpt: "We are pleased to announce that applications for the new academic session are now open. Limited spaces available.",
    },
    {
      date:    "March 2025",
      title:   "Our Pupils Excel at State Science Fair",
      excerpt: "Three of our Primary 6 pupils won gold at the Kaduna State Science and Technology Fair. We are incredibly proud.",
    },
  ],

  /* ── Social media (set to null to hide icon) ── */
  facebook:  "https://facebook.com/brightmindsacademy",
  instagram: null,
  twitter:   null,
  youtube:   null,

  /* ── SEO ── */
  metaTitle: "Bright Minds Academy | Quality Nursery & Primary School in Kaduna",
  metaDesc:  "Bright Minds Academy offers quality nursery and primary education in Kaduna. Enrol your child today — admissions now open for 2025/2026.",

  /* ── Footer ── */
  footerTagline: "Providing quality education since 2010.",
  copyrightYear: "2025",

};
