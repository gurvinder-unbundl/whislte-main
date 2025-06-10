// schemas.js
const medicalOrganizationSchema = {
  "@context": "https://schema.org",
  "@type": "MedicalOrganization",
  name: "Whistle",
  url: "https://whistle.in/",
  logo: "https://whistle.in/images/logo.svg",
  description:
    "Whistle provides high-quality orthodontic care specializing in invisible braces and clear teeth aligners.",
  address: {
    "@type": "PostalAddress",
    streetAddress:
      "Third Floor, Eldeco Centre, Block A, MRTS Station, Malviya Nagar",
    addressLocality: "New Delhi",
    addressRegion: "Delhi",
    postalCode: "110017",
    addressCountry: "India",
  },
  contactPoint: {
    "@type": "ContactPoint",
    telephone: "18003095252",
    contactType: "customer service",
    availableLanguage: ["English"],
  },
  sameAs: [
    "https://www.facebook.com/Whistle.india.in//",
    "https://x.com/whistleindia_in",
    "https://in.linkedin.com/company/whistle-india-in",
  ],
};

const dentistSchema = {
  "@context": "https://schema.org",
  "@type": "Dentist",
  name: "Whistle - Vasant Kunj",
  url: "https://whistle.in/location/Vasant-Kunj",
  logo: "https://whistle.in/path-to-your-logo.png",
  description:
    "Whistle's Vasant Kunj location provides professional orthodontic care with services like invisible braces and clear aligners.",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Specific Address Not Listed",
    addressLocality: "Vasant Kunj",
    addressRegion: "New Delhi",
    postalCode: "Postal Code",
    addressCountry: "IN",
  },
  contactPoint: {
    "@type": "ContactPoint",
    telephone: "1800-309-5252",
    contactType: "customer service",
    availableLanguage: ["English"],
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
      ],
      opens: "09:00",
      closes: "18:00",
    },
  ],
  sameAs: [
    "https://www.facebook.com/Whistle.india.in//",
    "https://x.com/whistleindia_in",
  ],
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "What services does Whistle offer?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Whistle specializes in orthodontic care, offering invisible braces and clear aligners tailored to individual needs.",
      },
    },
    {
      "@type": "Question",
      name: "How does Whistle ensure the quality of its aligners?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Whistle's aligners are custom-made using advanced technology and are monitored by licensed orthodontists throughout the treatment process.",
      },
    },
    {
      "@type": "Question",
      name: "How can I book a consultation with Whistle?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "You can book a consultation through the Whistle website or contact their customer service at 1800-309-5252.",
      },
    },
    {
      "@type": "Question",
      name: "Where is Whistle located?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Whistle has locations in various cities, including New Delhi, with a branch in Vasant Kunj.",
      },
    },
  ],
};

const webPageSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  name: "About Us - Whistle",
  url: "https://whistle.in/about-us",
  description:
    "Learn about Whistle, a provider of premium orthodontic care specializing in invisible braces and clear aligners.",
  breadcrumb: {
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: "https://whistle.in/",
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "About Us",
        item: "https://whistle.in/about-us",
      },
    ],
  },
  isPartOf: {
    "@type": "WebSite",
    name: "Whistle",
    url: "https://whistle.in/",
  },
  about: {
    "@type": "Thing",
    name: "Orthodontic Care and Aligners",
  },
};
const BreadCrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    {
      "@type": "ListItem",
      position: 1,
      name: "Home",
      item: "https://whistle.in/",
    },
    {
      "@type": "ListItem",
      position: 2,
      name: "Blog",
      item: "https://whistle.in/blog/",
    },
    {
      "@type": "ListItem",
      position: 3,
      name: "Aligners",
      item: "https://whistle.in/blog/aligners/",
    },
    {
      "@type": "ListItem",
      position: 4,
      name: "Braces vs Clear Aligners",
      item: "https://whistle.in/blog/aligners/braces-vs-clear-aligners",
    },
  ],
};

export {
  medicalOrganizationSchema,
  dentistSchema,
  faqSchema,
  webPageSchema,
  BreadCrumbSchema,
};
