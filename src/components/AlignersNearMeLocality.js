import Header from "./layouts/Header.js";
import Footer from "./layouts/Footer.js";
import PageNotFound from "./PageNotFound.js";
import "./AlignerCost.css";
import BookingAlignerCost from "./BookingAlignerCost.js";
import Loading from "./Loading.js";
import axios from "axios";
import React, { useEffect, useState, useRef } from "react";
import { Link, useParams } from "react-router-dom";
import { Swiper, SwiperSlide } from "swiper/react";
import StarRatings from "react-star-ratings";
import MetaTags from "./MetaTags.js";
import DynamicWebPageSchema from "./Schema/DynamicWebpageSchema.js";
import ProductsDetailsTable from "./ProductsDetailsTable.js";
import Faq from "./Faq.js";

// Import Swiper styles
import "swiper/css";
import "swiper/css/effect-fade";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "swiper/css/autoplay";

const AlignersNearMe = () => {
  const { city, sublocation } = useParams();
  const [loading, setLoading] = useState(true);
  const [productsData, setProductsData] = useState([]);
  const [productCategoryData, setProductCategoryData] = useState([]);
  const [thirdGallery, setThirdGallery] = useState([]);
  const [firstGallery, setFirstGallery] = useState([]);
  const [productReviewData, setProductReviewData] = useState([]);
  const [alignersNearMeCms, setAlignersNearMeCms] = useState(null);
  const [clinicData, setClinicData] = useState(null);
  const [stateName, setStateName] = useState([]);
  const [notFound, setNotFound] = useState(false);
  const topNavRef = useRef(null);

  const base = "aligners-near-me";
  // const slug = city && sublocation ? `${base}-${city.toLowerCase()}-${sublocation.toLowerCase()}` : "";
  const slug = 
  city && sublocation &&
  city === city.toLowerCase() &&
  sublocation === sublocation.toLowerCase()
    ? `${base}-${city}-${sublocation}`
    : "";


  useEffect(() => {
    const scrollToTop = () => {
      setTimeout(() => {
        window.scrollTo(0, 0);
      }, 100);
    };
    scrollToTop();
  }, []);

  useEffect(() => {
    getGalleryData();
    fetchData();
  }, []);

  useEffect(() => {
    if (alignersNearMeCms !== null) clinicDetails();
  }, [alignersNearMeCms]);

  const getGalleryData = async () => {
    try {
      const galleryResponse = await axios.get(`${process.env.REACT_APP_API_URL}gallery`);
      const thirdGallery = galleryResponse.data.data.filter((item) => item.id === 314);
      let bannerGallery = [];

      if (city) {
        const slug = sublocation ? `${base}-${city.toLowerCase()}-${sublocation.toLowerCase()}` : `${base}-${city.toLowerCase()}`;
        bannerGallery = galleryResponse?.data?.data.filter((item) => slugify(item.title) === slug);
      }

      if (!bannerGallery || bannerGallery.length === 0) {
        bannerGallery = galleryResponse?.data?.data.filter((item) => item.id === 314);
      }

      setFirstGallery(bannerGallery[0]);
      setThirdGallery(thirdGallery);
    } catch (error) {
      console.error("Error fetching gallery data:", error);
    }
  };

  const slugify = (text) => {
    return text
      .toString()
      .toLowerCase()
      .trim()
      .replace(/\s+/g, "-")
      .replace(/[^\w\-]+/g, "")
      .replace(/\-\-+/g, "-");
  };

  const clinicDetails = async () => {
    try {
      setLoading(true);
      const [clinicResponse, cityListResponse] = await Promise.all([
        axios.get(`${process.env.REACT_APP_API_URL}clinic/${sublocation}`),
        axios.get(`${process.env.REACT_APP_API_URL}location`),
      ]);

      setClinicData(clinicResponse?.data?.data);
      setStateName(cityListResponse.data.data);
    } catch (e) {
      console.error("Error fetching clinic details:", e.message);
      setNotFound(true);
    } finally {
      setLoading(false);
    }
  };

  const fetchData = async () => {
    try {
      setLoading(true);
      const [
        productListingResponse,
        productReviewResponse,
        productCategoryResponse,
        cmsResponse,
      ] = await Promise.all([
        axios.get(`${process.env.REACT_APP_API_URL}productsListingByCatgeory/aligners`),
        axios.get(`${process.env.REACT_APP_API_URL}productReviewByCatgeory/2`),
        axios.get(`${process.env.REACT_APP_API_URL}categoryDataBySlug/aligners`),
        axios.get(`${process.env.REACT_APP_API_URL}cms`),
      ]);

      setProductsData(productListingResponse.data.data);
      setProductReviewData(productReviewResponse.data.data);
      setProductCategoryData(productCategoryResponse.data.data[0]);

      const data = cmsResponse.data.data.find((item) => item.slug === slug);
      if (data) {
        setAlignersNearMeCms(data);
      } else {
        setNotFound(true);
        setAlignersNearMeCms(null);
      }
    } catch (error) {
      console.error("Error fetching data:", error);
      setNotFound(true);
    } finally {
      setLoading(false);
    }
  };

  // Scroll handling for top navigation
  useEffect(() => {
    const handleScroll = () => {
      const topNav = topNavRef.current;
      const headerHeight = 70;

      if (topNav) {
        const topNavH = topNav.offsetHeight;
        const topNavPos = document.getElementById("topnavpos");
        const topNavPosY = topNavPos?.offsetTop || 0;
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
          topNav.children[0].innerHTML = topNav.children[1].children[prmNum].innerHTML;
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const currentPageUrl = window.location.href;
  const matchedCity = stateName.find((city) => city.id === parseInt(clinicData?.city));

  // Render logic: Only render content if all required data is present
  if (loading) {
    return (
      <>
        <Header />
        <Loading />
        <Footer />
      </>
    );
  }

  if (notFound || !alignersNearMeCms || (sublocation && !clinicData)) {
    return (
      <>
        <Header />
        <PageNotFound />
        <Footer />
      </>
    );
  }

  return (
    <>
     <style>
      {`table{width:100%;border-collapse:collapse;margin:20px 0;font-size:18px;text-align:left}th,td{border:1px solid #ddd;padding:10px}th{background-color:#f4f4f4;font-weight:bold}tbody tr:first-child td{font-weight:bold}tr:nth-child(even){background-color:#f9f9f9}tr:hover{background-color:#f1f1f1;transition:background-color .3s ease-in-out}@media (max-width:768px){div[id^="content"]{overflow-x:auto;display:block}div[id^="content"] table{width:100%;max-width:600px;border-collapse:collapse}td{font-size:14px}}
`}
    </style>
      <Header />
      <DynamicWebPageSchema pageType="aligners-near-me" data={{city,sublocation}} />
      <MetaTags
        title={alignersNearMeCms.meta_tag_title}
        description={alignersNearMeCms.meta_tag_description}
        keywords={alignersNearMeCms.meta_tag_keyword}
        url={currentPageUrl}
      />

      <div className="pgProduct tbc-wrapper ac-wrapper">
        {/* Breadcrumbs */}
        <section className="breadcrumbs" id="sec0">
          <div className="container clearfix">
            <div className="dv"><Link to="/">Home</Link></div>
            <div className="dv"><Link to={`/${base}`}>Aligners Near Me</Link></div>
            {clinicData && matchedCity && (
              <>
                <div className="dv"><Link to={`/${base}/${city}`}>{matchedCity.city}</Link></div>
                <div className="dv">{clinicData.clinic_name}</div>
              </>
            )}
          </div>
        </section>

        {/* Clinic Section or Banner */}
        {clinicData ? (
          <section className="clinic-section">
            <div className="clinic-details">
              <h1>Best Invisible Braces in<br />{clinicData.clinic_name}, {matchedCity?.city}</h1>
              <div className="clinic-ratings">
                <p>4.9/5 Average Rating</p>
                {[...Array(5)].map((_, i) => (
                  <svg key={i} xmlns="http://www.w3.org/2000/svg" width="29" height="27" viewBox="0 0 24 22" fill="none">
                    <path d="M11.6936 0L14.4315 8.2918H23.2914L16.1236 13.4164L18.8614 21.7082L11.6936 16.5836L4.52582 21.7082L7.26367 13.4164L0.0958691 8.2918H8.95576L11.6936 0Z" fill="#F2C830" />
                  </svg>
                ))}
              </div>
              <div className="t2">
                All Days Open ({clinicData.clinic_start_hr} AM - 08:00 PM)
                {clinicData.closed_days ? ` ${clinicData.closed_days} (CLOSED)` : null}
              </div>
              <div className="t1">{clinicData.location}</div>
            </div>
            <div className="clinic-images">
              <div className="pc1">
                <img className="img-desktop" src={thirdGallery[0]?.image_url} alt={thirdGallery[0]?.img_alt_text} title={thirdGallery[0]?.img_title} />
              </div>
              <div className="pc2">
                <img className="img-mobile" src={thirdGallery[0]?.mobile_img_url} alt={thirdGallery[0]?.img_alt_text} title={thirdGallery[0]?.img_title} />
              </div>
            </div>
            <div className="call-back-form">
              <BookingAlignerCost />
            </div>
          </section>
        ) : (
          <section className="topbanner">
            <div className="pc">
              <img className="img-desktop" src={firstGallery?.image_url} alt={firstGallery?.img_alt_text} title={firstGallery?.img_title} />
              <img className="img-mobile" src={firstGallery?.mobile_img_url} alt={firstGallery?.img_alt_text} title={firstGallery?.img_title} />
            </div>
            <div className="call-back-form">
              <BookingAlignerCost />
            </div>
          </section>
        )}

        {/* Breadcrumbs Again */}
        <section className="breadcrumbs" id="sec1">
          <div className="container clearfix">
            <div className="dv"><Link to="/">Home</Link></div>
            <div className="dv">{alignersNearMeCms?.title}</div>
          </div>
        </section>

       

        {/* Review Swiper */}


            <section className="section sec1 hp_sec3" id="sec2">
              <div className="container" dangerouslySetInnerHTML={{
                      __html: alignersNearMeCms?.subhedding1,
                    }}/>
                
              
            </section>

            {/* <div id="ALIGN">
              <div
                dangerouslySetInnerHTML={{
                  __html: productCategoryData?.sec1_what_head,
                }}
              />
              <div
                dangerouslySetInnerHTML={{
                  __html: productCategoryData?.sec2_intro_head,
                }}
              />
            </div> */}

            {/* <section id="sec3" className="section sec2">
              <div className="container">
              <ProductsDetailsTable productsData={productsData} />
              </div>
            </section> */}
            <div className="container">
              <ProductsDetailsTable productsData={productsData} />
              </div>
            <section id="sec4" className="section sec3">
              <div className="container" dangerouslySetInnerHTML={{
                __html: alignersNearMeCms?.subhedding2,
              }}>
               
              </div>
            </section>
               <section id="sec9" className="section sec8">
              <div className="container">
                {/* <div className="title">
                  <h2
                    dangerouslySetInnerHTML={{
                      __html: productCategoryData?.sec9_comparison_head,
                    }}
                  />
                  <h3
                    dangerouslySetInnerHTML={{
                      __html: productCategoryData?.sec9_comparison_subhead,
                    }}
                  />
                </div> */}

                <div
                  dangerouslySetInnerHTML={{
                    __html: productCategoryData?.sec9_comparison_table,
                  }}
                />
                <p
                  class="highlight-text"
                  dangerouslySetInnerHTML={{
                    __html: productCategoryData?.sec9_comparison_footer,
                  }}
                />
              </div>
            </section>
            <section id="sec5" className="section sec4">
              <div className="container clearfix" dangerouslySetInnerHTML={{
                __html: alignersNearMeCms?.subhedding3,
              }}>
               
              </div>
                
            </section>

           <div className="container sec6">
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
                      slidesPerView: 2.5,
                      spaceBetween: 20,
                    },
                    980: {
                      slidesPerView: 3,
                      spaceBetween: 30,
                    },
                  }}
                  className="mySwiper"
                >
                  {productReviewData.map((review, index) => {
                    return (
                      <SwiperSlide key={index}>
                        <div className="item">
                          <div className="nm_ct">
                            <div className="pc">
                              <img
                                src={review?.user_image}
                                alt={review?.user_name}
                                title={review?.user_name}
                              />
                            </div>
                            <div className="nm">{review.user_name}</div>
                          </div>
                          {/* <div className="st"> */}
                          {/* <div className="bg"></div> */}
                          {/* <div className="pc"><img src="/images/stars.png" /></div> */}
                          <div className="star-rating">
                            <StarRatings
                              rating={parseFloat(review.rating)}
                              starRatedColor="#ffcc35"
                              // changeRating={changeRating}
                              numberOfStars={5}
                              starDimension="22px"
                              starSpacing="3px"
                              name="rating"
                            />
                          </div>

                          {/* </div> */}
                          <div className="clear"></div>
                          <div className="tx">{review.review}</div>
                        </div>
                      </SwiperSlide>
                    );
                  })}
                </Swiper>
                {/* <Link className="btn_1">View All</Link> */}
              </div>

            <section id="sec7" className="section sec6">
              <div className="container" dangerouslySetInnerHTML={{
                __html: alignersNearMeCms?.subhedding4,
              }}>
               
              </div>
            </section>
            
            <section id="sec8" className="section sec6">
              <div className="container" dangerouslySetInnerHTML={{
                __html: alignersNearMeCms?.content,
              }}>
               
              </div>
            
            </section>
            <section id="sec9" className="section sec6">
              
            </section>
            

          <Faq faqCategoryId={2} sectionId="sec10" />
        </div>
      <Footer />
    </>
  );
};

export default AlignersNearMe;