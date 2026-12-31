/*
  ======================================================
  EDIT THIS FILE to change your details, packages and photos.
  Everything else on the site is built from this file.
  ======================================================
*/
window.SITE_CONFIG = {
  // Your name / studio name (shown in header, footer, about)
  name: "Your Name",

  // Short headline shown on the front page
  tagline: "Photographs that feel like you.",

  // Shown under the hero
  location: "City, Country",

  // Instagram profile URL and handle
  instagram: "https://www.instagram.com/shutterl_ine/",

  // Contact details for booking requests
  email: "hello@example.com",
  // WhatsApp number with country code, digits only (e.g. "15551234567")
  whatsapp: "10000000000",

  // About paragraph
  about: "Write a short paragraph about yourself, your style and how you like to work with clients. Keep it personal and honest.",

  // Packages. Set price to "" to hide it. "featured" highlights one card.
  packages: [
    {
      id: "portrait",
      name: "Portrait",
      price: "$150",
      duration: "1 hour",
      description: "A focused session for headshots, personal branding or a simple portrait refresh.",
      features: ["Up to 1 location", "1 outfit", "20 edited photos", "Online gallery"],
      featured: false
    },
    {
      id: "couples",
      name: "Couples & Family",
      price: "$280",
      duration: "2 hours",
      description: "Relaxed, natural photos for couples, families and small groups.",
      features: ["Up to 2 locations", "2 outfits", "40 edited photos", "Online gallery", "Print-ready files"],
      featured: true
    },
    {
      id: "event",
      name: "Event Coverage",
      price: "$450",
      duration: "4 hours",
      description: "Birthdays, parties, small weddings and private events, shot as they happen.",
      features: ["Full event coverage", "60+ edited photos", "Fast turnaround", "Online gallery"],
      featured: false
    }
  ],

  // Gallery photos. Put the image files in the photos/ folder.
  // category is used for the filter buttons.
  gallery: [
    { src: "photos/01.jpg", alt: "Portrait in soft window light", category: "Portrait" },
    { src: "photos/02.jpg", alt: "Couple walking at golden hour", category: "Couples" },
    { src: "photos/03.jpg", alt: "Close-up editorial portrait", category: "Portrait" },
    { src: "photos/04.jpg", alt: "Event guests laughing", category: "Events" },
    { src: "photos/05.jpg", alt: "Family on a beach", category: "Couples" },
    { src: "photos/06.jpg", alt: "Street portrait at night", category: "Portrait" }
  ]
};
