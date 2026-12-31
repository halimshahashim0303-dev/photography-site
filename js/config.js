/*
  ======================================================
  EDIT THIS FILE to change your details, packages and photos.
  Everything else on the site is built from this file.
  ======================================================
*/
window.SITE_CONFIG = {
  // Site brand, shown in the header and footer
  brand: "Shutterline",

  // Your name, shown in the About section and bio
  name: "Halimsha",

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
  about: "I'm Halimsha, a photographer creating portraits, events and travel images. I work closely with each client to capture natural moments and clean, timeless frames.",

  // Packages. Set price to "" to hide it. "featured" highlights one card.
  packages: [
    {
      id: "gallery10",
      name: "Edited Photos 10",
      price: "SEK 1,000",
      duration: "",
      description: "10 edited photos delivered as a digital gallery.",
      features: ["10 edited photos", "Digital gallery"],
      featured: false
    },
    {
      id: "gallery20",
      name: "Edited Photos 20",
      price: "SEK 1,800",
      duration: "",
      description: "20 edited photos delivered as a digital gallery.",
      features: ["20 edited photos", "Digital gallery"],
      featured: true
    },
    {
      id: "album25",
      name: "Edited Photo 25",
      price: "SEK 2,400",
      duration: "",
      description: "25 edited photos with a digital album and a short video.",
      features: ["25 edited photos", "Digital album", "Short video (1-2 min)"],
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
    { src: "photos/09.jpg", alt: "Cobblestone street leading to a lake", category: "Travel" },
    { src: "photos/10.jpg", alt: "Green Lamborghini parked on a coastal road", category: "Cars" }
  ]
};
