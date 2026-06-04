/* ============================================================
   SEBRA WEBSITES — SCHOOL TEMPLATE CONFIG
   Premium Plan (10 pages)
   ------------------------------------------------------------
   Fill in every value below. Do NOT edit any HTML files.
   Set any optional value to null to hide that element.
   ============================================================ */

const CLIENT = {

  /* ── Identity ── */
  name:          "Bright Minds Academy",
  shortName:     "BMA",
  tagline:       "Shaping Tomorrow's Leaders",
  logo:          "assets/images/logo.png",
  favicon:       "assets/images/favicon.png",

  /* ── Colors ── */
  primaryColor:  "#0d2d6e",
  accentColor:   "#c9a84c",
  lightBg:       "#f5f7fb",

  /* ── Contact ── */
  phone:         "080 1234 5678",
  email:         "info@brightmindsacademy.ng",
  whatsapp:      "2348012345678",
  address:       "12 School Road, GRA, Kaduna",
  mapEmbed:      "https://www.google.com/maps/embed?pb=!1m18...",

  /* ── Hero ── */
  heroImage:     "assets/images/hero.jpg",
  heroHeading:   "Where Every Child Thrives",
  heroSubtext:   "Providing quality nursery and primary education in the heart of Kaduna since 2010.",
  heroCTA:       "Apply for Admission",
  heroCTALink:   "admissions.html",

  /* ── About ── */
  founded:       "2010",
  about:         "Bright Minds Academy is a leading nursery and primary school committed to academic excellence, character development, and a safe learning environment for children aged 3 to 12.",
  mission:       "To nurture curious, confident, and compassionate learners who are prepared for the world.",
  vision:        "To be the most trusted school for early childhood and primary education in Kaduna State.",
  aboutImage:    "assets/images/about.jpg",

  /* ── Stats ── */
  stats: [
    { value: "500+", label: "Students Enrolled" },
    { value: "35",   label: "Qualified Teachers" },
    { value: "15",   label: "Years of Excellence" },
    { value: "98%",  label: "Parent Satisfaction" },
  ],

  /* ── Academics ── */
  classes: [
    { name: "Creche",        age: "Ages 0–2",  desc: "A safe, nurturing space for our youngest learners with trained caregivers." },
    { name: "Nursery 1 & 2", age: "Ages 3–4",  desc: "Play-based learning that builds language, motor skills, and social confidence." },
    { name: "Pre-Primary",   age: "Ages 5–6",  desc: "Structured introduction to literacy, numeracy, and foundational subjects." },
    { name: "Primary 1–3",   age: "Ages 6–9",  desc: "Core subjects with hands-on activities, building strong academic habits." },
    { name: "Primary 4–6",   age: "Ages 9–12", desc: "Advanced curriculum preparing pupils for secondary school entrance exams." },
  ],

  /* ── Features ── */
  features: [
    { icon: "fa-solid fa-school", title: "Modern Facilities",    desc: "Fully equipped classrooms, computer lab, and a safe outdoor play area." },
    { icon: "fa-solid fa-chalkboard-user", title: "Experienced Teachers", desc: "All teachers are NCE/B.Ed qualified with ongoing professional development." },
    { icon: "fa-solid fa-book-open-reader", title: "Broad Curriculum",     desc: "Nigerian national curriculum enriched with STEM, arts, and ICT." },
    { icon: "fa-solid fa-shield-halved", title: "Safe Environment",     desc: "24/7 security, CCTV coverage, and strict child protection policies." },
    { icon: "fa-solid fa-utensils", title: "School Feeding",       desc: "Nutritious daily meals prepared on-site by our catering team." },
    { icon: "fa-solid fa-trophy", title: "Proven Results",       desc: "Consistent top performers in Common Entrance and state competitions." },
  ],

  /* ── Admissions ── */
  admissionsOpen:    true,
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

  /* ── News ── */
  news: [
    { date: "May 2025",   title: "2025 Inter-House Sports Results",        excerpt: "Blue House clinched the overall trophy at this year's exciting inter-house sports day." },
    { date: "April 2025", title: "Admission Now Open for 2025/2026",       excerpt: "Applications for the new academic session are now open. Limited spaces available." },
    { date: "March 2025", title: "Our Pupils Excel at State Science Fair",  excerpt: "Three of our Primary 6 pupils won gold at the Kaduna State Science and Technology Fair." },
  ],

  /* ── Gallery
       Each item: { src, caption }
       src = path relative to this folder e.g. "assets/images/gallery/sports-day.jpg"
       Recommended: compress all gallery images to under 300KB each            ── */
  gallery: [
    { src: "assets/images/gallery/sports-day.jpg",      caption: "Inter-House Sports Day 2024" },
    { src: "assets/images/gallery/graduation.jpg",       caption: "Nursery Graduation Ceremony" },
    { src: "assets/images/gallery/science-fair.jpg",     caption: "State Science Fair Winners" },
    { src: "assets/images/gallery/cultural-day.jpg",     caption: "Annual Cultural Day" },
    { src: "assets/images/gallery/classroom.jpg",        caption: "Primary 4 in Session" },
    { src: "assets/images/gallery/computer-lab.jpg",     caption: "ICT Laboratory" },
    { src: "assets/images/gallery/library.jpg",          caption: "School Library" },
    { src: "assets/images/gallery/playground.jpg",       caption: "Outdoor Play Area" },
  ],

  /* ── School fees table
       Each category has a name and a list of items with class and amount.
       Add or remove categories and rows to match the school's real fee schedule. ── */
  feesDisclaimer: "Fees are reviewed at the beginning of each academic session. The figures below are for the 2025/2026 session.",
  feeCategories: [
    {
      category: "Creche & Nursery",
      items: [
        { level: "Creche (0–2 years)",  termly: "₦45,000", annual: "₦135,000" },
        { level: "Nursery 1",           termly: "₦38,000", annual: "₦114,000" },
        { level: "Nursery 2",           termly: "₦38,000", annual: "₦114,000" },
        { level: "Pre-Primary",         termly: "₦40,000", annual: "₦120,000" },
      ],
    },
    {
      category: "Primary School",
      items: [
        { level: "Primary 1",  termly: "₦42,000", annual: "₦126,000" },
        { level: "Primary 2",  termly: "₦42,000", annual: "₦126,000" },
        { level: "Primary 3",  termly: "₦44,000", annual: "₦132,000" },
        { level: "Primary 4",  termly: "₦44,000", annual: "₦132,000" },
        { level: "Primary 5",  termly: "₦46,000", annual: "₦138,000" },
        { level: "Primary 6",  termly: "₦46,000", annual: "₦138,000" },
      ],
    },
    {
      category: "Additional Services",
      items: [
        { level: "School Bus (per term)",       termly: "₦12,000", annual: "₦36,000" },
        { level: "After-School Care",           termly: "₦8,000",  annual: "₦24,000" },
        { level: "Application Fee (one-time)",  termly: "₦5,000",  annual: "—" },
      ],
    },
  ],

  /* ── Social ── */
  facebook:  "https://facebook.com/brightmindsacademy",
  instagram: "https://instagram.com/brightmindsacademy",
  twitter:   null,
  youtube:   null,

  /* ── SEO ── */
  metaTitle: "Bright Minds Academy | Quality Nursery & Primary School in Kaduna",
  metaDesc:  "Bright Minds Academy — quality nursery and primary education in Kaduna. View our gallery, fee schedule, and apply online.",

  /* ── Footer ── */
  footerTagline: "Providing quality education since 2010.",
  copyrightYear: "2025",

};
