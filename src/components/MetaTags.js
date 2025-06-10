import React from "react";
import { Helmet } from "react-helmet";

const MetaTags = ({ title, description, keywords,url}) => {
  return (
    <Helmet>
      {title && <title>{title}</title>}
      {description && <meta name="description" content={description} />}
      {keywords && <meta name="keywords" content={keywords} />}
      {/* {title && <meta property="og:title" content={title} />} */}
      {/* {description &&  <meta property="og:description" content={description} />} */}
      {url &&  <meta property="og:url" content={url}/>}
      {/* {<meta property="og:image" content={`${process.env.REACT_APP_IMG_URL}`}/>} */}
    </Helmet>
  );
};

export default MetaTags;
