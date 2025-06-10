import React from "react";
import { Helmet } from "react-helmet";
import DynamicBreadCrumbSchema from "./DynamicBreadCrumbSchema";

const DynamicWebPageSchema = ({ pageType, data }) => {
  const baseUrl = "https://whistle.in/";
  const generateBreadcrumbs = (pageType, data) => {
    const breadcrumbs = [{ name: "Home", url: "" }];

    if (pageType === "blog") {
      breadcrumbs.push(
        { name: "Blog", url: "blog" }
        // {
        //   name: data?.type_name,
        //   url: `/blog/${data?.type_name.toLowerCase()}`,
        // },
        // { name: data?.blog_title, url: null }
      );
    } else if (pageType === "blog-list") {
      breadcrumbs.push(
        { name: "Blog", url: "blog" },
        {
          name: data?.type_name,
          url: `blog/${data?.type_name.toLowerCase()}`,
        }
      );
    } else if (pageType === "content") {
      breadcrumbs.push({ name: data?.title, url: data?.slug });
    } else if (pageType === "blog-content") {
      breadcrumbs.push(
        { name: "Blog", url: "blog" },
        {
          name: data?.type_name,
          url: `blog/${data?.type_name.toLowerCase()}`,
        },
        {
          name: data?.slug,
          url: `blog/${data?.type_name.toLowerCase()}/${data?.slug.toLowerCase()}`,
        }
      );
    } else if (pageType === "treatment") {
      breadcrumbs.push({
        name: data?.title,
        url: "treatment",
      });
    } else if (pageType === "product") {
      breadcrumbs.push({
        name: data?.name,
        url: data?.slug,
      });
    } else if (pageType === "location") {
      breadcrumbs.push({
        name: data?.title,
        url: `${data?.slug}`,
      });
    } else if (pageType === "treatment-category") {
      breadcrumbs.push(
        { name: "Treatments", url: "treatment" },
        {
          name: data?.treatment_name,
          url: `treatment/${data?.treatment_slug}`,
        }
      );
    } else if (pageType === "clinics") {
      breadcrumbs.push(
        { name: "Location", url: "location" },
        {
          name: data?.clinic_name,
          url: `location/${data?.clinic_name_slug}`,
        }
      );
    } else if (pageType === "about-us") {
      breadcrumbs.push({ name: "About Us", url: data?.slug });
    } else if (pageType === "media") {
      breadcrumbs.push({ name: "Media", url: data?.slug });
    } else if (pageType === "career") {
      breadcrumbs.push({ name: "Careers", url: data?.slug });
    } else if (pageType === "faqs") {
      breadcrumbs.push({ name: "Faqs", url: data?.slug });
    }
        else if (pageType === "aligners-cost") {
        breadcrumbs.push(
          { name: "Aligners Cost", url: "aligners-cost" }
        );

        if (data?.city) {
          breadcrumbs.push({
            name:  data.city.split("-").map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(" "),
            url: `aligners-cost/${data.city.toLowerCase()}`
          });
        }
      }
      else if (pageType === "teeth-braces-cost") {
        breadcrumbs.push(
          { name: "Teeth Braces Cost", url: "teeth-braces-cost" }
        );

        if (data?.city) {
          breadcrumbs.push({
            name:  data.city.split("-").map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(" "),
            url: `teeth-braces-cost/${data.city.toLowerCase()}`
          });
        }
      }
      else if (pageType === "aligners-near-me") {
        breadcrumbs.push(
          { name: "Aligners Near Me", url: "aligners-near-me" }
        );

        if (data?.city) {
          breadcrumbs.push({
            name:  data.city.split("-").map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(" "),
            url: `aligners-near-me/${data.city.toLowerCase()}`
          });
        }
         if (data?.sublocation) {
          breadcrumbs.push({
            name:  data.sublocation.split("-").map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(" "),
            url: `aligners-near-me/${data.city.toLowerCase()}/${data.sublocation.toLowerCase()}`
          });
        }
      }

    return breadcrumbs.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.url ? `${baseUrl}${item.url}` : baseUrl,
    }));
  };
  const BreadCrumbData = generateBreadcrumbs(pageType, data);
  const generateSchema = (pageType, data) => {
    // Default structure for WebPage schema

    const schema = {
      "@context": "https://schema.org",
      "@type": "WebPage",

      isPartOf: {
        "@type": "WebSite",
        name: "Whistle",
        url: baseUrl,
      },
      breadcrumb: {
        "@type": "BreadcrumbList",
        itemListElement: BreadCrumbData,
      },
    };

    // Adjust schema based on pageType
    if (pageType === "blog") {
      schema.about = {
        "@type": "Thing",
        name: "Blog about Orthodontic Care and Aligners",
      };
      schema.name = data?.title;
      schema.url = `${baseUrl}${data?.slug || ""}`;
      schema.description = data?.meta_tag_description;
    } else if (pageType === "blog-list") {
      schema.about = {
        "@type": "Thing",
        name: "Blog about Orthodontic Care and Aligners",
      };
      schema.name = `Blogs-${data?.type_name}`;
      schema.url = `${baseUrl}blog/${data?.type_name.toLowerCase() || ""}`;
      schema.description = data?.meta_tag_description;
    } else if (pageType === "blog-content") {
      schema.about = {
        "@type": "Thing",
        name: `Blog about ${data?.type_name.toLowerCase()}`,
      };
      schema.name = `Blogs-${data?.type_name}`;
      schema.url = `${baseUrl}blog/${data?.type_name.toLowerCase() || ""}/${
        data?.slug.toLowerCase() || ""} `;
      schema.description = data?.meta_tag_description;
    } else if (pageType === "location") {
      schema.about = {
        "@type": "Thing",
        name: "Location",
      };
      schema.name = data?.title;
      schema.url = `${baseUrl}${data?.slug || ""}`;
      schema.description = data?.meta_tag_description;
    } else if (pageType === "treatment") {
      schema.about = {
        "@type": "Thing",
        name: "Treatments",
      };
      schema.name = data?.title;
      schema.url = `${baseUrl}${"treatment" || ""}`;
      schema.description = data?.meta_tag_description;
    } else if (pageType === "treatment-category") {
      schema.about = {
        "@type": "Thing",
        name: "Dental Treatment Information",
      };
      schema.name = data?.treatment_name;
      schema.url = `${baseUrl}treatment/${data?.treatment_slug || ""}`;
      schema.description = data?.meta_tag_description;
    } else if (pageType === "clinics") {
      schema.about = {
        "@type": "Thing",
        name: "Clinics Information",
      };
      schema.name = data?.clinic_name;
      schema.url = `${baseUrl}location/${data?.clinic_name_slug || ""}`;
      schema.description = data?.location;
    } else if (pageType === "product") {
      schema.about = {
        "@type": "Thing",
        name: "Whistle Products",
      };
      schema.name = data?.name;
      schema.url = `${baseUrl}${data?.slug || ""}`;
      schema.description = data?.meta_tag_description;
    } else if (pageType === "about-us") {
      schema.about = {
        "@type": "Thing",
        name: "About Whistle",
      };
      schema.name = data?.title;
      schema.url = `${baseUrl}${"about-us" || ""}`;
      schema.description = data?.meta_tag_description;
    } else if (pageType === "media") {
      schema.about = {
        "@type": "Thing",
        name: "Whistle Media",
      };
      schema.name = data?.title;
      schema.url = `${baseUrl}${"media" || ""}`;
      schema.description = data?.meta_tag_description;
    } else if (pageType === "contact") {
      schema.about = {
        "@type": "Thing",
        name: "Contact Us",
      };
      schema.mainEntityOfPage = {
        "@type": "ContactPage",
        name: "Contact Whistle",
        url: `${baseUrl}/contact-us`,
      };
    } else if (pageType === "career") {
      schema.about = {
        "@type": "Thing",
        name: "Whistle Careers",
      };
      schema.name = data?.title;
      schema.url = `${baseUrl}${"careers" || ""}`;
      schema.description = data?.meta_tag_description;
    } else if (pageType === "faqs") {
      schema.about = {
        "@type": "Thing",
        name: "Whistle FAQS",
      };
      schema.name = data?.title;
      schema.url = `${baseUrl}${data?.slug || ""}`;
      schema.description = data?.meta_tag_description;
    } else if (pageType === "content") {
      schema.about = {
        "@type": "Thing",
        name: `Whistle ${data?.title}`,
      };
      schema.name = data?.title;
      schema.url = `${baseUrl}${data?.slug || ""}`;
      schema.description = data?.meta_tag_description;
    }
    else if (pageType === "aligner-cost") {
      schema.about = {
        "@type": "Thing",
        name: `Whistle ${data?.title}`,
      };
      schema.name = data?.title;
      schema.url = `${baseUrl}${data?.slug || ""}`;
      schema.description = data?.meta_tag_description;
    }

    return schema;
  };

  if (!pageType || !data) {
    return null;
  }

  const schemaJSON = generateSchema(pageType, data);

  return (
    <>
      <DynamicBreadCrumbSchema breadcrumb={BreadCrumbData} />
      <Helmet>
        <script type="application/ld+json">
          {JSON.stringify(schemaJSON, null, 2)}
        </script>
      </Helmet>
    </>
  );
};

export default DynamicWebPageSchema;
