/**
 * Easy-to-edit site configuration.
 * Add your Etsy shop URL below when ready.
 * Leave blank to keep the Etsy button disabled.
 */
export const siteConfig = {
  siteName: "Indivisual",
  /**
   * Etsy shop URL. Example: "https://www.etsy.com/shop/YourShopName"
   * Leave as "" until the shop is live.
   */
  etsyUrl: "",
  /**
   * Main logo path relative to /public
   * Default: images/logo.png
   */
  logoPath: "images/logo.png",
  /**
   * Optional fallback filename inside /public/images/logo/
   * Used only if logoPath is missing.
   */
  logoFilename: "",
} as const;

export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/oz-dinkum", label: "OZ Dinkum" },
  { href: "/blart", label: "Blart" },
  { href: "/iconic", label: "Iconic" },
] as const;

export const homeContent = {
  aboutHeading: "My story",
  about: [
    "I first discovered my artistic talents at Strathmore High, where I was drawn to abstract styles. After high school, I applied to do an arts degree at La Trobe University, but I couldn’t get in because I’d failed maths.",
    "I was also very mechanically minded, so I pursued a career in electrotechnology. All the while, I loved doing arty stuff, mainly designing logos and icons for my own businesses as well as a lot of others.",
    "Since retiring, I have pursued a more contemporary outlook where I have tried to show and create some unique ideas.",
  ],
  contactLabel: "Contact",
  contactEmail: "raynic1368@gmail.com",
} as const;

export const collections = {
  ozDinkum: {
    slug: "oz-dinkum",
    href: "/oz-dinkum",
    title: "The OZ Dinkum Series",
    shortTitle: "OZ Dinkum",
    homeSummary:
      "This series incorporates most Australian native animals reptiles and birds, these images are laser engraved into painted wood displaying a 3D effect when viewing. Surrounding the engravings are impressions Eucalyptus leaves which are placed on the surface individually, these are then kept wet which allows them to leave their mark",
    imageFolder: "ozdinkum",
    description: [
      "This series incorporates most Australian native animals reptiles and birds, these images are laser engraved into painted wood displaying a 3D effect when viewing. Surrounding the engravings are impressions Eucalyptus leaves which are placed on the surface individually, these are then kept wet which allows them to leave their mark",
    ],
  },
  blart: {
    slug: "blart",
    href: "/blart",
    title: "The Blart Series",
    shortTitle: "Blart",
    homeSummary:
      "Bubble art has been around for some time, usually done by schoolchildren and always in colour. I liked the concept of Bubble art so I made implements to blow my own, I tried color but didn't like the results at all, black turned out to be the magic potion. My black paint mix leaves fantastic patterns and smaller bubbles on flat plastic white or enamel but the best patterns are left on shiny whiteboard, no 2 bubbles are the same, they are all unique",
    imageFolder: "blart",
    description: [
      "Bubble art has been around for some time, usually done by schoolchildren and always in colour. I liked the concept of Bubble art so I made implements to blow my own, I tried color but didn't like the results at all, black turned out to be the magic potion. My black paint mix leaves fantastic patterns and smaller bubbles on flat plastic white or enamel but the best patterns are left on shiny whiteboard, no 2 bubbles are the same, they are all unique",
    ],
  },
  iconic: {
    slug: "iconic",
    href: "/iconic",
    title: "Iconic Series",
    shortTitle: "Iconic",
    homeSummary:
      "In the past I have made a lot of Logos' and icons for my own and other businesses, here is a montage of icons. enough for two colorful pieces",
    imageFolder: "iconic",
    previewFilename: "icon16.png",
    galleryFilenames: ["icons1.png", "icons2.png"],
    description: [
      "In the past I have made a lot of Logos' and icons for my own and other businesses, here is a montage of icons. enough for two colorful pieces",
    ],
  },
} as const;
