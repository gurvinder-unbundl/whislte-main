import React from "react";
import { Helmet } from "react-helmet";

const MetaTagsNew = ({ title, description, keywords, url }) => {
  return (
    <Helmet>
      {title && <meta property="og:title" content={title} />}
      {description && <meta name="description" content={description} />}
      {title && <title>{title}</title>}
      {description && <meta property="og:description" content={description} />}
      {keywords && <meta name="keywords" content={keywords} />}
      {url && <meta property="og:url" content={url} />}
    </Helmet>
  );
};

export default MetaTagsNew;
