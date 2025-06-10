import React, { useEffect, useState, useCallback } from "react";
import Header from "./layouts/Header.js";
import Footer from "./layouts/Footer.js";
import Loading from "./Loading.js";
import { Link } from "react-router-dom";
import { useConfig } from "./ConfigContext.js";
import { useLocation } from "react-router-dom";
import axios from "axios";
import MetaTags from "./MetaTags.js";
import DynamicWebPageSchema from "./Schema/DynamicWebpageSchema.js";

const ConditionsTreatments = () => {
  const [loading, setLoading] = useState(true);
  const { treatmentTypeData } = useConfig();
  const [cms, setCms] = useState([]);
  const location = useLocation();
  const baseUrl = location.pathname.split("/").pop();
  const [windowWidth, setWindowWidth] = useState(window.innerWidth);
  const [firstGallery, setFirstGallery] = useState([]);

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
        (item) => item.slug === "treatments"
      );
      setCms(cmsData);
    } catch (error) {
      console.error("Error fetching data:", error);
    } finally {
      setLoading(false);
    }
  }, [baseUrl, setCms, setLoading]);

  useEffect(() => {
    fetchData();
    getGalleryData();
  }, [fetchData]);

  useEffect(() => {
    const handleResize = () => {
      setWindowWidth(window.innerWidth);
    };

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  const changeImageMobile = () => {
    return windowWidth < 767 ? "images/mb_" : "images/";
  };

  useEffect(() => {
    changeImageMobile();
  }, [windowWidth]);

  const BannerSlide = React.memo(({ data }) => {
    const { image_url, mobile_img_url, img_alt_text, img_title } = data;
    const title = "Media banner";
    const updatedSrc = windowWidth < 767 ? mobile_img_url : image_url;

    useEffect(() => {
      const image = new Image();
      image.onload = () => {
        setLoading(false);
      };
      image.src = updatedSrc;

      return () => {
        image.onload = null;
      };
    }, [updatedSrc]);

    return (
      <div className="pc">
        <img
          loading="lazy"
          src={updatedSrc}
          alt={img_alt_text}
          title={img_title}
        />
      </div>
    );
  });

  const getGalleryData = async () => {
    const result = await axios.get(`${process.env.REACT_APP_API_URL}gallery`);
    const data = result.data.data;

    const firstGallery = data.filter((item) => item.id === 160);

    setFirstGallery(firstGallery);
  };

  const currentPageUrl = window.location.href;

  return (
    <>
      <MetaTags
        title={cms[0]?.meta_tag_title}
        description={cms[0]?.meta_tag_description}
        keywords={cms[0]?.meta_tag_keyword}
        url={currentPageUrl}
      />
      <Header />
      <DynamicWebPageSchema pageType="treatment" data={cms[0]} />
      {loading ? (
        <Loading />
      ) : (
        <>
          <div className="pgHome pgCon">
            <section className="topbanner">
              {firstGallery.map((data, index) => (
                <BannerSlide key={index} data={data} />
              ))}
              <div className="container">
                <h1>Conditions & Treatments</h1>
              </div>
            </section>

            <section className="breadcrumbs" id="sec1">
              <div className="container clearfix">
                <div className="dv">
                  <a href="/">Home</a>
                </div>
                <div className="dv">Treatments</div>
              </div>
            </section>

            <section className="hp_sec3">
              <div className="container">
                <div className="title">
                  <h2>
                    Conditions & <span>Treatments</span>
                  </h2>
                  <h3>Know all about Teeth Issues and how you can fix them</h3>
                </div>
                <div className="grd">
                  {treatmentTypeData
                    .filter((treat, index) => treat.linking_status === 1)
                    .map((item) => (
                      <div className="item" key={item.id}>
                        <div className="pc">
                          <img
                            src={item?.image}
                            alt={item?.img_alt_text}
                            title={item?.img_title}
                          />
                          {/* <img src={item.image ? item.image : "images/con_pic1.jpg"} alt={item.image_alt_text} /> */}
                          <div className="sh"></div>
                        </div>
                        <div className="grad"></div>
                        <div className="tx">
                          <div className="t1">{item.treatment_name}</div>
                          <div className="t2">{item.short_desc}</div>
                          <Link
                            to={`/treatment/${item.treatment_slug}`}
                            className="lk"
                          >
                            Read more
                          </Link>
                          {/* <Link to={{ pathname: `/treatment/${item.treatment_slug}`, state: { treatmentName: item.treatment_name } }} className="lk">Read more</Link> */}
                          {/* <Link to={`/treatment/${item.treatment_slug}?treatmentName=${encodeURIComponent(item.treatment_name)}`} className="lk">Read more</Link> */}
                        </div>
                      </div>
                    ))}
                </div>
              </div>
            </section>
          </div>
        </>
      )}
      <Footer />
    </>
  );
};
export default ConditionsTreatments;
