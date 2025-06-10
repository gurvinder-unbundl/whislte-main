import React from "react";
import { Helmet } from "react-helmet";

const DynamicBreadCrumbSchema = ({ breadcrumb }) => {
  if (!breadcrumb) {
    return null;
  }
  const baseUrl = "https://whistle.in/";

  const generateSchema = (breadcrumb) => {
    const schema = {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",

      itemListElement: breadcrumb,
    };
    return schema;
  };

  const schemaJSON = generateSchema(breadcrumb);

  return (
    <Helmet>
      <script type="application/ld+json">
        {JSON.stringify(schemaJSON, null, 2)}
      </script>
    </Helmet>
  );
};

export default DynamicBreadCrumbSchema;
