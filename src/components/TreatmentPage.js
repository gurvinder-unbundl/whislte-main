import React, { useEffect, useState, useRef } from "react";
import Header from "./layouts/Header.js";
import Footer from "./layouts/Footer.js";
import Loading from "./Loading.js";
import axios from "axios";
import { Swiper, SwiperSlide } from "swiper/react";
import { Link } from "react-router-dom";
import { useParams,useNavigate } from "react-router-dom";

// Import Swiper styles
import "swiper/css";
import "swiper/css/effect-fade";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "swiper/css/autoplay";

// import required modules

import Faq from "./Faq.js"; // Import the Popup component
import MetaTags from "./MetaTags.js";
import DynamicWebPageSchema from "./Schema/DynamicWebpageSchema.js";

const TreatmentPage = () => {
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState("1");
  const { treatment_slug } = useParams();
  const [treatmentDetails, setTreatmentDetails] = useState(null);
  const [activesTab, setActivesTab] = useState(false);
  const [beforeAfterData, setBeforeAfterData] = useState([]);
  const [firstGallery, setFirstGallery] = useState([]);
  const [windowWidth, setWindowWidth] = useState(window.innerWidth);
  const navigate = useNavigate();
  const topNavRef = useRef(null);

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
    const fetchTreatmentDetails = async () => {
      try {
        setLoading(true);
        const response = await axios.get(
          `${process.env.REACT_APP_API_URL}treatmentDetails/${treatment_slug}`
        );
        if (!response?.data?.data) {
          navigate('/');
          return;
        }
        const treat_id = response?.data?.data?.id;
        setTreatmentDetails(response.data);

        const beforeAfterDataResponse = await axios.get(
          `${process.env.REACT_APP_API_URL}getByTreatmentBeforeAfterData/${treat_id}`
        );
        setBeforeAfterData(beforeAfterDataResponse.data.data);
      } catch (error) {
        console.error("Error fetching treatment details: ", error);
      } finally {
        setLoading(false);
      }
    };
    fetchTreatmentDetails();
  }, [treatment_slug]);

  // Section tab start here
  useEffect(() => {
    const handleScroll = () => {
      const topNav = topNavRef.current;
      const headerHeight = 70;

      if (topNav) {
        const topNavH = topNav.offsetHeight;
        const topNavPos = document.getElementById("topnavpos");
        const topNavPosY = topNavPos.offsetTop;
        const yScroll = window.scrollY;

        if (yScroll > topNavPosY - headerHeight) {
          topNav.classList.add("scroll");
          topNavPos.style.height = `${topNavH}px`;
          if (window.innerWidth <= 1200) {
            topNav.style.display = "block";
          }
        } else {
          topNav.classList.remove("scroll");
          topNavPos.style.height = "0px";
          if (window.innerWidth <= 1200) {
            topNav.style.display = "none";
          }
        }

        for (let i = 0; i < topNav.children[1].childElementCount; i++) {
          scrollFunc(i);
        }
      }
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const scrollFunc = (prmNum) => {
    const topNav = topNavRef.current;
    const headerHeight = 70;
    const yScroll = window.scrollY;
    const topNavH = topNav.offsetHeight;
    const staticOffset = headerHeight + topNavH;
    const secElem = document.getElementById(`sec${prmNum + 1}`);

    if (secElem) {
      if (yScroll > secElem.offsetTop - staticOffset) {
        for (let i = 0; i < topNav.children[1].childElementCount; i++) {
          topNav.children[1].children[i].classList.remove("active");
        }
        topNav.children[1].children[prmNum].classList.add("active");
        topNav.children[0].innerHTML =
          topNav.children[1].children[prmNum].innerHTML;
      }
    }
  };

  const handleTabClick = (tabId) => {
    setActiveTab(tabId);
    setActivesTab(false);
    // Scroll to the corresponding section if needed
    const section = document.getElementById(`sec${tabId}`);
    if (section) {
      section.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const toggleContainer = (containerId) => {
    const container = document.getElementById(containerId);
    if (container) {
      const allContainers = document.querySelectorAll(".toggle-container");
      allContainers.forEach((item) => {
        if (item.id !== containerId) {
          item.classList.remove("active");
        }
      });
      container.classList.toggle("active");

      const accordionIcon = container.previousElementSibling;
      if (accordionIcon) {
        accordionIcon.classList.toggle("active");
      }

      const otherContainers = document.querySelectorAll(
        ".toggle-container:not(#" + containerId + ")"
      );
      otherContainers.forEach((item) => {
        item.classList.remove("active");
        const otherAccordionIcon = item.previousElementSibling;
        if (otherAccordionIcon) {
          otherAccordionIcon.classList.remove("active");
        }
      });
    }
  };

  const handleMenuToggle = () => {
    setActivesTab((prevActiveTab) => !prevActiveTab);
    // setActiveClick(true);
  };

  const [showVideo, setShowVideo] = useState(false);

  const handlePlayClick = () => {
    setShowVideo(true);
  };

  const handleCloseClick = () => {
    setShowVideo(false);
  };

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

  useEffect(() => {
    getGalleryData();
  }, []);

  const currentPageUrl = window.location.href;

  return (
    <>
      <MetaTags
        title={treatmentDetails?.data?.meta_tag_title}
        description={treatmentDetails?.data?.meta_tag_description}
        keywords={treatmentDetails?.data?.meta_tag_keywords}
        url={currentPageUrl}
      />

      <Header />
      <DynamicWebPageSchema
        pageType="treatment-category"
        data={treatmentDetails?.data}
      />

      {loading ? (
        <Loading />
      ) : (
        <>
          <div className="pgProduct pgOpen">
            <Link to={firstGallery[0]?.img_url}>
            <section className="topbanner">
            {firstGallery.map((data, index) => {
             
              return <BannerSlide key={index} data={data} />;
            })}
              <div className="container">
                <h1>{treatmentDetails?.data?.short_desc}</h1>
              </div>
            </section>
            </Link>

            <div id="topnavpos"></div>
            <section id="topNav" className="topnav" ref={topNavRef}>
              <div
                className={`mb_ttl ${activesTab ? "active" : ""}`}
                onClick={handleMenuToggle}
                id="mb_ttl"
              >
                What is Open Bite
              </div>
              <div className={`container ${activesTab ? "active" : ""}`}>
                <div
                  rel="1"
                  className={`lk ${activeTab === "1" ? "active" : ""}`}
                  onClick={() => handleTabClick("1")}
                >
                  {treatmentDetails?.data.section1_title}
                </div>
                <div
                  rel="2"
                  className={`lk ${activeTab === "2" ? "active" : ""}`}
                  onClick={() => handleTabClick("2")}
                >
                  {treatmentDetails?.data.section2_title}
                </div>
                <div
                  rel="3"
                  className={`lk ${activeTab === "3" ? "active" : ""}`}
                  onClick={() => handleTabClick("3")}
                >
                  {treatmentDetails?.data.section3_title}
                </div>
                <div
                  rel="4"
                  className={`lk ${activeTab === "4" ? "active" : ""}`}
                  onClick={() => handleTabClick("4")}
                >
                  {treatmentDetails?.data.section4_title}
                </div>
                <div
                  rel="5"
                  className={`lk ${activeTab === "5" ? "active" : ""}`}
                  onClick={() => handleTabClick("5")}
                >
                  Before & After
                </div>
                <div
                  rel="6"
                  className={`lk ${activeTab === "6" ? "active" : ""}`}
                  onClick={() => handleTabClick("6")}
                >
                  FAQs
                </div>
              </div>
            </section>

            <section className="breadcrumbs" id="sec1">
              <div className="container clearfix">
                <div className="dv">
                  <Link to="/">Home</Link>
                </div>
                <div className="dv">
                  <Link to="/treatment">Treatments</Link>
                </div>
                <div className="dv">
                  {treatmentDetails?.data?.treatment_name}
                </div>
              </div>
            </section>

            <section id="sec1" className="section sec13">
              <div className="container">
                <div className="pc_tx">
                  <div
                    className="pc_tx_l"
                    dangerouslySetInnerHTML={{
                      __html: treatmentDetails?.data?.section1_details,
                    }}
                  />
                  <div className="pc_tx_r">
                    <div>
                      <img
                        src={treatmentDetails?.data?.what_are_teeth_gap_img}
                        alt={treatmentDetails?.data?.what_are_teeth_gap_img_alt_text}
                        title={treatmentDetails?.data?.img_title}
                      />
                    </div>
                  </div>
                </div>
              </div>
            </section>

            <section id="sec2" className="section sec14">
              <div className="container">
                <div className="pc_tx rev">
                  <div className="pc_tx_l">
                    <div
                      dangerouslySetInnerHTML={{
                        __html: treatmentDetails?.data?.section2_details,
                      }}
                    />
                    <div className="ct">
                      {treatmentDetails?.data?.treatments_impact.map(
                        (impact, index) => (
                          <div key={index} className="acc">
                            <div
                              className="acc_btn js-toggle"
                              data-container={`set-${impact?.id}`}
                              onClick={() =>
                                toggleContainer(`set-${impact?.id}`)
                              }
                            >
                              {impact?.impact_title}
                            </div>
                            <div
                              className="acc_tx toggle-container"
                              id={`set-${impact?.id}`}
                            >
                              <div className="t1">{impact?.impact_detail}</div>
                            </div>
                          </div>
                        )
                      )}
                    </div>
                  </div>
                  <div className="pc_tx_r">
                    <div>
                      <img
                        src={treatmentDetails?.data?.impact_of_teeth_gap_img}
                        alt={treatmentDetails?.data?.impact_of_teeth_gap_img_alt_text}
                        title={treatmentDetails?.data?.img_title}
                      />
                    </div>
                  </div>
                </div>
              </div>
            </section>
            <section id="sec3" className="section sec15">
              <div className="container">
                <div className="pc_tx">
                  <div
                    className="pc_tx_l"
                    dangerouslySetInnerHTML={{
                      __html: treatmentDetails?.data?.section3_details,
                    }}
                  />
                  <div className="pc_tx_r">
                    <div>
                      <img
                        src={treatmentDetails?.data?.why_fix_teeth_gap_img}
                        alt={treatmentDetails?.data?.why_fix_teeth_gap_img_alt_text}
                        title={treatmentDetails?.data?.img_title}
                      />
                    </div>
                  </div>
                </div>
              </div>
            </section>

            <section id="sec4" className="section sec16">
              <div className="container">
                <div className="title">
                  <h2>
                    {treatmentDetails?.data?.treatment_name}
                    <span> Correction Process</span>
                  </h2>
                </div>
                <div className="pc">
                  {treatmentDetails?.data?.video_url &&
                  treatmentDetails?.data?.thumbnail_url ? (
                    showVideo ? (
                      <>
                        <div
                          className="close-btn c1"
                          onClick={handleCloseClick}
                        >
                          <span>
                            <img src="/images/btn_close.svg" alt="close-img" />
                          </span>
                        </div>
                        <video controls autoPlay className="img">
                          <source
                            src={treatmentDetails?.data?.video_url}
                            type="video/mp4"
                          />
                        </video>
                      </>
                    ) : (
                      <>
                        <img
                          className="img"
                          src={treatmentDetails?.data?.thumbnail_url}
                          alt="thumbnail-img"
                          title={treatmentDetails?.data?.img_title}
                        />
                        <div className="play" onClick={handlePlayClick}>
                          <img src="/images/ic_play3.svg" alt="play-img" />
                        </div>
                      </>
                    )
                  ) : null}
                </div>

                <div
                  className="grd clearfix"
                  dangerouslySetInnerHTML={{
                    __html: treatmentDetails?.data?.section4_details,
                  }}
                ></div>
              </div>
            </section>

            {beforeAfterData && beforeAfterData?.length > 0 && (
              <section id="sec5" className="section sec7">
                <div className="container">
                  <div className="title">
                    <h2>
                      Before, <span>Meet After</span>
                    </h2>
                    <h3>See stunning smile transformations</h3>
                  </div>
                  <div className="owl-carousel owl-theme">
                    <Swiper
                      pagination={{
                        clickable: true,
                      }}
                      loop={false}
                      breakpoints={{
                        0: {
                          slidesPerView: 1.2,
                          spaceBetween: 16,
                        },
                        767: {
                          slidesPerView: 1.5,
                          spaceBetween: 20,
                        },
                        980: {
                          slidesPerView: 2,
                          spaceBetween: 40,
                        },
                      }}
                      className="mySwiper"
                    >
                      {beforeAfterData.map((slide) => (
                        <SwiperSlide key={slide.id}>
                          <div className="item">
                            <div className="t1">{slide?.title}</div>
                            <div className="pc pc1">
                              <img
                                src={slide?.before_img}
                                alt={slide?.before_img_alt_text}
                                title={slide?.before_img_title}
                              />
                              <div className="lbl">Before</div>
                            </div>
                            <div className="pc pc2">
                              <img
                                src={slide?.after_img}
                                alt={slide?.after_img_alt_text}
                                title={slide?.after_img_title}
                              />
                              <div className="lbl">After</div>
                            </div>
                            <div className="t2">{slide.description}</div>
                          </div>
                        </SwiperSlide>
                      ))}
                    </Swiper>
                  </div>
                </div>
              </section>
            )}

            <Faq
              faqCategoryId={4}
              sectionId="sec6"
              id={treatmentDetails?.data?.id}
            />
          </div>
        </>
      )}
      <Footer />
    </>
  );
};
export default TreatmentPage;
