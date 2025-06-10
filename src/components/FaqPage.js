import React, { useState, useCallback, useEffect } from "react";
import Header from "./layouts/Header.js";
import Footer from "./layouts/Footer.js";
import Loading from "./Loading.js";
import Faq from "./Faq.js";
import { Link } from "react-router-dom";
import { useLocation } from "react-router-dom";
import axios from "axios";
import MetaTags from "./MetaTags.js";
import DynamicWebPageSchema from "./Schema/DynamicWebpageSchema.js";

export default function FaqPage({ faqCategoryId }) {
  const [cms, setCms] = useState([]);
  const location = useLocation();
  const baseUrl = location.pathname.split("/").pop();
  const [loading, setLoading] = useState(false);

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

  const fetchData = useCallback(async () => {
    try {
      const cmsResponse = await axios.get(
        `${process.env.REACT_APP_API_URL}cms`
      );
      const cmsData = cmsResponse.data.data.filter(
        (item) => item.slug === baseUrl
      );
      setCms(cmsData);
    } catch (error) {
      console.error("Error fetching data:", error);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const currentPageUrl = window.location.href;

  return (
    <>
      <MetaTags
        title={cms[0]?.title}
        description={cms[0]?.meta_tag_description}
        keywords={cms[0]?.meta_tag_keyword}
        url={currentPageUrl}
      />

      <DynamicWebPageSchema pageType="faqs" data={cms[0]} />

      <Header />
      {loading ? (
        <Loading />
      ) : (
        <div className="pgProduct">
          <div className="pgMedia ">
            <section className="breadcrumbs">
              <div className="container clearfix">
                <div className="dv">
                  <Link to="/">Home</Link>
                </div>
                <div className="dv">Faqs</div>
              </div>
            </section>
            <Faq faqCategoryId={3} />
          </div>
        </div>
      )}

      <Footer />
    </>
  );
}
