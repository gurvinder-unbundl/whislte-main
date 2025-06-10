import React, { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import axios from "axios";
import Header from "./layouts/Header.js";
import Footer from "./layouts/Footer.js";
import Loading from "./Loading.js";
import MetaTags from "./MetaTags.js";
import DynamicWebPageSchema from "./Schema/DynamicWebpageSchema.js";

const ContentPage = () => {
  const [content, setContent] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const location = useLocation();

  useEffect(() => {
    // Scroll to the top of the page after a short delay
    const scrollToTop = () => {
      setTimeout(() => {
        window.scrollTo(0, 0);
      }, 100);
    };

    // Call the scrollToTop function when the component mounts
    scrollToTop();
  }, []);

  useEffect(() => {
    fetchData();
  }, [location]);

  const fetchData = async () => {
    try {
      const response = await axios.get(`${process.env.REACT_APP_API_URL}cms`);
      const slug = location.pathname.replace("/", "");
      const data = response.data.data.find((item) => item.slug === slug);
      setContent(data);
      setLoading(false);
    } catch (error) {
      console.error("Error fetching data:", error);
      setError(error);
      setLoading(false);
    }
  };

  const currentPageUrl = window.location.href;

  return (
    <>
      <MetaTags
        title={content?.title}
        description={content?.meta_tag_description}
        keywords={content?.meta_tag_keyword}
        url={currentPageUrl}
      />
      <Header />
      <DynamicWebPageSchema pageType="content" data={content} />
      {loading ? (
        <Loading />
      ) : (
        <div className="pgAbout">
          {error ? (
            <div className="error-message">
              Error fetching data. Please try again later.
            </div>
          ) : (
            <>
              <section className="topbanner">
                <div className="containers">
                  {content?.title && <h1 className="txs">{content?.title}</h1>}
                </div>
              </section>
              <div
                class="content-cms"
                dangerouslySetInnerHTML={{ __html: content?.content }}
              />
            </>
          )}
        </div>
      )}
      <Footer />
    </>
  );
};

export default ContentPage;
