import React from "react";
import { Helmet } from "react-helmet";

const MetaTagRobot = ({ noIndex = false, noFollow = false }) => {
  return (
    <Helmet>
      {noIndex && <meta name="robots" content="noindex, nofollow" />}
      {!noIndex && <meta name="robots" content="index, follow" />}
    </Helmet>
  );
};

export default MetaTagRobot;
