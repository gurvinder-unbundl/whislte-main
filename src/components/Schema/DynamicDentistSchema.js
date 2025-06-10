import React from "react";
import { Helmet } from "react-helmet";

const DynamicDentistSchema = ({ clinicData }) => {
  if (!clinicData) {
    return null;
  }

  const dentistSchema = {
    "@context": "https://schema.org",
    "@type": "Dentist",
    name: clinicData.clinic_name || "Default Clinic Name",
    url: `https://${clinicData.location_url || "whistle.in"}`,
    logo: clinicData.logo || "https://whistle.in/images/logo.svg",
    description:
      clinicData.description ||
      `Visit Whistle Dental Clinic in ${clinicData.clinic_name}, for expert teeth aligners and crowns. Experience advanced dental care and personalized treatments for a perfect smile.`,
    address: {
      "@type": "PostalAddress",
      streetAddress: clinicData.location || "Address not specified",
      addressLocality: clinicData.city || "City not specified",
      addressRegion: clinicData.state || "State not specified",
      postalCode: clinicData.pincode || "Postal Code not specified",
      addressCountry: "IN",
    },
    contactPoint: {
      "@type": "ContactPoint",
      telephone: clinicData.contact_no || "Phone not specified",
      contactType: "customer service",
      availableLanguage: clinicData.language_spoken || ["English"],
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: clinicData.closed_days
          ? []
          : [
              "Monday",
              "Tuesday",
              "Wednesday",
              "Thursday",
              "Friday",
              "Saturday",
              "Sunday",
            ],
        opens: clinicData.clinic_start_hr || "09:00",
        closes: clinicData.clinic_end_hr || "18:00",
      },
    ],
    sameAs: clinicData.google_review_url
      ? [clinicData.google_review_url]
      : [
          "https://www.facebook.com/Whistle.india.in//",
          "https://x.com/whistleindia_in",
        ],
  };

  return (
    <Helmet>
      <script type="application/ld+json">
        {JSON.stringify(dentistSchema, null, 2)}
      </script>
    </Helmet>
  );
};

export default DynamicDentistSchema;
