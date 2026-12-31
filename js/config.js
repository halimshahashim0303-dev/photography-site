/*
  ======================================================
  EDIT THIS FILE to change your details, packages and photos.
  Everything else on the site is built from this file.
  ======================================================
*/
window.SITE_CONFIG = {
  // Your name / studio name (shown in header, footer, about)
  name: "Halim Shah",

  // Short headline shown on the front page
  tagline: "Photographs that feel like you.",

  // Shown under the hero
  location: "City, Country",

  // Instagram profile URL and handle
  instagram: "https://www.instagram.com/shutterl_ine/",

  // Contact details for booking requests
  email: "hello@example.com",
  // WhatsApp number with country code, digits only (e.g. "15551234567")
  whatsapp: "46728590835",

  // WhatsApp catalog link, shown next to the booking buttons and in the footer
  catalogUrl: "https://wa.me/c/46728590835",

  // About paragraph
  about: "I'm Halim Shah, a photographer creating portraits, events and travel images. I work closely with each client to capture natural moments and clean, timeless frames.",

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
    { src: "photos/01.jpg", alt: "Seated portrait on a timber bench under warm lights", category: "Portrait" },
    { src: "photos/02.jpg", alt: "Street portrait leaning against a brick building", category: "Portrait" },
    { src: "photos/03.jpg", alt: "Horse carriage passing a historic palace", category: "Travel" },
    { src: "photos/04.jpg", alt: "Singer performing on stage", category: "Events" },
    { src: "photos/05.jpg", alt: "DJ performing at a shopping centre", category: "Events" },
    { src: "photos/06.jpg", alt: "Historic town hall at dusk", category: "Travel" },
    { src: "photos/07.jpg", alt: "Aerial view of a rushing waterfall", category: "Aerial" },
    { src: "photos/08.jpg", alt: "Aerial view of a river through pine forest", category: "Aerial" },
    { src: "photos/09.jpg", alt: "Cobblestone street leading to a lake", category: "Travel" }
  ]
};
