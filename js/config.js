/**
 * ============================================================================
 *  DENTAL CLINIC TEMPLATE — CENTRAL CONFIGURATION FILE (config.js)
 * ============================================================================
 *
 *  How to customize this website:
 *  1. Edit any text, phone number, email, address, or image path below.
 *  2. Save this file and refresh your browser — the entire website updates
 *     automatically without touching HTML or CSS!
 *
 *  Tip: Keep quotes ('...' or "...") intact when editing values.
 * ============================================================================
 */

const CLINIC_CONFIG = {
  // --------------------------------------------------------------------------
  // 1. BRAND & CLINIC IDENTITY
  // --------------------------------------------------------------------------
  brand: {
    name: "Dentistry", // Shown in Header logo, Footer logo, and Page Title
    pageTitle: "Dentistry — Gentle Dental Care & Modern Clinic",
    tagline:
      "Education is the foundation for personal and societal growth, providing individuals with gentle, modern dental care.",
    copyright: "© 2026 Dentistry. All Rights Reserved.",
  },

  // --------------------------------------------------------------------------
  // 2. WHATSAPP DIRECT BOOKING SETTINGS
  //    All "Make Appointment", "Find Consultation", and form submissions
  //    open WhatsApp directly with a pre-filled booking message.
  // --------------------------------------------------------------------------
  whatsapp: {
    countryCode: "91", // Country code without '+' (e.g., "91" for India, "1" for US)
    number: "8606411892", // 10-digit WhatsApp number (no spaces or dashes)
    quickBookingMessage:
      "Hello! I would like to book a dental appointment at your clinic.",
  },

  // --------------------------------------------------------------------------
  // 3. CONTACT DETAILS (Top Bar & Footer)
  // --------------------------------------------------------------------------
  contact: {
    phoneDisplay: "+91 86064 11892", // Displayed in top bar & footer
    phoneHref: "tel:+918606411892", // Click-to-call link
    email: "info@dentistryclinic.com",
    addressShort: "MG Road, Kochi, Kerala 682016", // Top utility bar
    addressFull: "702 MG Road, Suite 4B, Kochi, Kerala 682016", // Footer
    mapUrl: "https://maps.google.com/?q=MG+Road,+Kochi,+Kerala+682016", // Google Maps link for floating Map icon
  },

  // --------------------------------------------------------------------------
  // 4. SOCIAL MEDIA LINKS (Top Utility Bar)
  //    Set url to "#" or leave empty "" if not used.
  // --------------------------------------------------------------------------
  social: {
    facebook: "https://facebook.com",
    twitter: "https://x.com",
    instagram: "https://instagram.com",
    linkedin: "https://linkedin.com",
  },

  // --------------------------------------------------------------------------
  // 5. NAVIGATION BAR
  // --------------------------------------------------------------------------
  nav: {
    ctaText: "Make Appointment",
    links: [
      { label: "Home", href: "#home", active: true, hasPlus: true },
      { label: "About Us", href: "#about", active: false, hasPlus: false },
      { label: "Services", href: "#services", active: false, hasPlus: true },
      { label: "Gallery", href: "#gallery", active: false, hasPlus: true },
      { label: "Blog", href: "#blog", active: false, hasPlus: true },
    ],
  },

  // --------------------------------------------------------------------------
  // 6. HERO SECTION
  // --------------------------------------------------------------------------
  hero: {
    line1Text: "Nice Smiles",
    line2Text: "Happy Lives",
    description:
      "Their expertise encompasses a broad spectrum of services, from routine check-ups and cleanings to complex procedures like root canals, extractions, and the fitting of prosthetics.",
    primaryBtnText: "Make Appointment",
    secondaryBtnText: "Learn More Us",
    secondaryBtnHref: "#about",
    image: "assets/images/hero-smile.jpg",
    imageAlt: "Smiling dental patient showing bright healthy teeth",
  },

  // --------------------------------------------------------------------------
  // 7. SERVICES SECTION ("What Service We Offer")
  // --------------------------------------------------------------------------
  services: {
    eyebrow: "OUR SERVICES",
    heading: "What Service We Offer",
    ctaText: "Explore More Services",
    ctaHref: "#appointment",
    items: [
      {
        title: "Oral Examination",
        subtitle: "Routine check-ups",
        description:
          "An oral examination is a comprehensive assessment of your teeth and gums.",
        image: "assets/images/service-exam.jpg",
      },
      {
        title: "Root Canal Therapy",
        subtitle: "Infected tooth pulp",
        description:
          "Treatment for infected tooth pulp to save your natural tooth painlessly.",
        image: "assets/images/service-rootcanal.jpg",
      },
      {
        title: "Dental Cleaning",
        subtitle: "Teeth cleaning",
        description:
          "Professional teeth cleaning to remove plaque, stains, and tartar buildup.",
        image: "assets/images/service-cleaning.jpg",
      },
    ],
  },

  // --------------------------------------------------------------------------
  // 8. ABOUT US SECTION (Mission & Vision)
  // --------------------------------------------------------------------------
  about: {
    eyebrow: "ABOUT US",
    heading: "Difference of Gentle Dental Care",
    image: "assets/images/about-dentists.jpg",
    imageAlt: "Gentle dentists wearing surgical masks and caps",
    tabs: [
      {
        label: "Mission",
        title: "We Care For Your Teeth",
        text: "Commitment to quality, dedication to care, and your lasting wellness. Our promise is bringing gentle clinical excellence to every smile.",
      },
      {
        label: "Vision",
        title: "Where Smiles Begin",
        text: "Creating a calm, modern, and anxiety-free dental experience using advanced digital diagnostics and compassionate specialists.",
      },
    ],
  },

  // --------------------------------------------------------------------------
  // 9. CLINIC STATS (4 Circular Progress Rings)
  //    progressPercent controls how much of the cyan ring is filled (0-100).
  // --------------------------------------------------------------------------
  stats: [
    {
      value: "248+",
      targetNumber: 248,
      suffix: "+",
      progressPercent: 80,
      label: "Qualified Doctors",
    },
    {
      value: "50k+",
      targetNumber: 50,
      suffix: "k+",
      progressPercent: 72,
      label: "Happy Patients",
    },
    {
      value: "100%",
      targetNumber: 100,
      suffix: "%",
      progressPercent: 86,
      label: "Satisfaction Rate",
    },
    {
      value: "248",
      targetNumber: 248,
      suffix: "",
      progressPercent: 78,
      label: "Hospitals & Clinic",
    },
  ],

  // --------------------------------------------------------------------------
  // 10. IMAGE GALLERY ("Some Recent Shots")
  //     Exactly 5 photos for the asymmetric 3-column bento layout:
  //     [0] Top-Left, [1] Bottom-Left, [2] Center-Tall, [3] Top-Right (+), [4] Bottom-Right
  // --------------------------------------------------------------------------
  gallery: {
    eyebrow: "IMAGE GALLERY",
    heading: "Some Recent Shots",
    images: [
      {
        src: "assets/images/gallery-1.jpg",
        alt: "Dentist treating patient in modern clinic",
      },
      {
        src: "assets/images/gallery-2.jpg",
        alt: "Smiling senior dentist portrait in blue scrubs",
      },
      {
        src: "assets/images/gallery-3.jpg",
        alt: "Dentist examining patient with protective glasses",
      },
      {
        src: "assets/images/gallery-4.jpg",
        alt: "Modern dental treatment room",
      },
      {
        src: "assets/images/gallery-5.jpg",
        alt: "Dentist consulting with patient",
      },
    ],
  },

  // --------------------------------------------------------------------------
  // 11. FAQ & WHATSAPP CONSULTATION FORM
  // --------------------------------------------------------------------------
  faq: {
    eyebrow: "FAQ QUESTIONS",
    heading: "General Question and Answer",
    items: [
      {
        question: "Q: Sensitive Teeth Help?",
        answer:
          "You should brush your teeth twice a day, once in the morning and once before bed using a soft-bristle brush and desensitizing toothpaste. Regular check-ups help identify enamel wear early.",
      },
      {
        question: "Q: Checkups Twice A Year?",
        answer:
          "Yes! Visiting your dentist every six months allows early detection of cavities, gum inflammation, and plaque buildup before they become painful or costly.",
      },
      {
        question: "Q: How To Stop Cavities?",
        answer:
          "Limit sugary snacks, brush with fluoride toothpaste twice daily, floss once a day, and schedule routine professional cleanings and fluoride treatments.",
      },
      {
        question: "Q: Mouthwash Useful?",
        answer:
          "An alcohol-free therapeutic mouthwash helps reduce bacteria, freshen breath, and reach areas brushing misses, though it complements rather than replaces brushing and flossing.",
      },
    ],
  },

  bookingForm: {
    treatments: [
      "Oral Examination",
      "Root Canal Therapy",
      "Dental Cleaning & Scaling",
      "Teeth Whitening",
      "Dental Implants",
      "Braces & Clear Aligners",
      "Emergency Dental Care",
    ],
    submitBtnText: "Book via WhatsApp",
  },

  // --------------------------------------------------------------------------
  // 12. PATIENT TESTIMONIALS SLIDER
  // --------------------------------------------------------------------------
  testimonials: {
    eyebrow: "PATIENT'S FEEDBACK",
    heading: "What Our Patient's Says",
    items: [
      {
        name: "Joseph David",
        role: "CEO at DentalCare Group",
        avatar: "assets/images/testimonial-1.jpg",
        quote:
          '"Maintaining good dental hygiene is essential for overall health and well-being. Regular brushing, flossing, and routine dental check-ups here made my treatment completely painless and stress-free."',
      },
      {
        name: "Ananya Menon",
        role: "Architect",
        avatar: "assets/images/hero-smile.jpg",
        quote:
          '"The doctors explained every step of my teeth whitening and cleaning with so much patience. The clinic feels calm, spotless, and truly gentle."',
      },
      {
        name: "Rahul Nair",
        role: "Software Engineer",
        avatar: "assets/images/gallery-2.jpg",
        quote:
          '"Booked my root canal consultation directly through WhatsApp in under a minute. Zero waiting time and very caring staff!"',
      },
    ],
  },

  // --------------------------------------------------------------------------
  // 13. BLOG & ARTICLES SECTION
  // --------------------------------------------------------------------------
  blog: {
    eyebrow: "BLOG & NEWS",
    heading: "Latest Blog & Articles",
    ctaText: "Read More Blogs",
    ctaHref: "#appointment",
    posts: [
      {
        category: "Dental Health",
        author: "Admin",
        readTime: "6 min read",
        title:
          "Proper Dental Care Is Essential For Maintaining A Healthy Smile",
        image: "assets/images/blog-1.jpg",
      },
      {
        category: "Dental Health",
        author: "Admin",
        readTime: "5 min read",
        title:
          "How Routine Cleanings Prevent Gum Disease And Boost Confidence",
        image: "assets/images/blog-2.jpg",
      },
    ],
  },

  // --------------------------------------------------------------------------
  // 14. PARTNER LOGOS (Shown above Footer)
  // --------------------------------------------------------------------------
  partners: [
    "SmileCare",
    "DentaPlus",
    "OrthoLab",
    "PearlTech",
    "CareMed",
    "BioSmile",
    "BrightDent",
    "PureEnamel",
    "ClinicaPro",
  ],

  // --------------------------------------------------------------------------
  // 15. FOOTER COLUMNS
  // --------------------------------------------------------------------------
  footer: {
    pagesTitle: "Pages",
    pages: [
      { label: "Home", href: "#home" },
      { label: "Appointment", href: "#appointment" },
      { label: "Blog", href: "#blog" },
      { label: "Gallery", href: "#gallery" },
      { label: "Contact Us", href: "#appointment" },
    ],
    dentistsTitle: "Our Dentist",
    dentists: [
      "Dr. Sarah Jane",
      "Dr. David James",
      "Dr. Emma Grace",
      "Dr. Michael Thomas",
      "Dr. Mia Belle",
    ],
    scheduleTitle: "Time Schedule",
    schedule: [
      "Monday - 08:00 - 20:00",
      "Tuesday - 08:00 - 20:00",
      "Wednesday - 08:00 - 20:00",
      "Thursday - 08:00 - 20:00",
      "Friday - 08:00 - 20:00",
      "Saturday - 08:00 - 20:00",
    ],
  },
};
