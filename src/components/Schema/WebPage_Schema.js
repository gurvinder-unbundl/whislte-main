import React from 'react';
import { Helmet } from 'react-helmet';

const Schema = () => {
  const schemaData = { 
      "@context": "https://schema.org",
      "@type": "WebPage",
      "name": "About Us - Whistle",
      "url": "https://whistle.in/about-us",
      "description": "Learn about Whistle, a provider of premium orthodontic care specializing in invisible braces and clear aligners.",
      "breadcrumb": {
        "@type": "BreadcrumbList",
        "itemListElement": [
          {
            "@type": "ListItem",
            "position": 1,
            "name": "Home",
            "item": "https://whistle.in/"
          },
          {
            "@type": "ListItem",
            "position": 2,
            "name": "About Us",
            "item": "https://whistle.in/about-us"
          }
        ]
      },
      "isPartOf": {
        "@type": "WebSite",
        "name": "Whistle",
        "url": "https://whistle.in/"
      },
      "about": {
        "@type": "Thing",
        "name": "Orthodontic Care and Aligners"
      }
    
};

  return (
    <Helmet>
      <script type="application/ld+json">
        {JSON.stringify(schemaData)}
      </script>
    </Helmet>
  );
};

export default Schema;
