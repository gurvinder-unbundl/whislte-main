import Header from "./layouts/Header.js";
import Footer from "./layouts/Footer.js";
import PageNotFound from "./PageNotFound.js";
import "./AlignerCost.css";
import BookingAlignerCost from "./BookingAlignerCost.js";

import Loading from "./Loading.js";
import axios from "axios";

import React, { useEffect, useState, useRef, useMemo } from "react";
import { Link, useParams, useNavigate } from "react-router-dom";

import { Swiper, SwiperSlide } from "swiper/react";

import StarRatings from "react-star-ratings";
import { OverlayLoader } from "./OverlayLoader.js";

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
import ProductsDetailsTable from "./ProductsDetailsTable.js";

const AlignersNearMeCity = () => {
//   const { slug } = useParams(); // Access the id parameter from the URL


const [loading, setLoading] = useState(true);
const [productsData, setProductsData] = useState([]);
const [productCategoryData, setProductCategoryData] = useState([]);
const [thirdGallery, setThirdGallery] = useState([]);
const [firstGallery, setFirstGallery] = useState([]);
const [galleryData, setGalleryData] = useState([]);
const [productReviewData, setProductReviewData] = useState([]);
const [productSectionData, setProductSectionData] = useState([]);
const [productTreatmentData, setProductTreatmentData] = useState([]);
const [alignersNearMeCms, setAlignersNearMeCms] = useState([]);
const [bookingPopupVisible, setBookingPopupVisible] = useState(false);
const [detailsPopupVisible, setDetailsPopupVisible] = useState(false);
const [activeTab, setActiveTab] = useState("1");
const [videoUrl, setVideoUrl] = useState(null);
const [popupVisible, setPopupVisible] = useState(false);
const [selectedProduct, setSelectedProduct] = useState(null);
const [sucessMessage, setSucessMessage] = useState(null);
const [cityList, setCityList] = useState([]);
const [errors, setErrors] = useState({});
const [agreeChecked, setAgreeChecked] = useState(false);
const [beforeAfterData, setBeforeAfterData] = useState([]);
const [isSubmit, setIsSubmit] = useState(false);
const [otpMessage, setOtpMessage] = useState(null);
const [timer, setTimer] = useState(120);
const [timerActive, setTimerActive] = useState(true);
const [enteredOtp, setEnteredOtp] = useState("");
const [otp, setOtp] = useState("");
const [verified, setVerified] = useState(false);
const [activesTab, setActivesTab] = useState(false);

// Refs
const topNavRef = useRef(null);
const errorRef = useRef(null);
const videoRef = useRef(null);
const containerRefs = useRef({});


  

 
  const { city } = useParams();
// console.log("Route matched:", { city, sublocation });
// return;

  let slug ;
  const base = 'aligners-near-me';
 if (city) {
      if(city === city.toLowerCase())
        slug = `${base}-${city.toLowerCase()}`; // e.g., "teeth-braces-cost-delhi"
      else 
      slug = null;
      } else {
        slug = base; // e.g., "teeth-braces-cost"
      }

     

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
    getGalleryData();
  }, []);

  useEffect(() => { 
    fetchData();
  }, []);

  let pid = 2;

  let image_id = 202;
   
   const getcityList = async () => {
    try {
      const result = await axios.get(
        `${process.env.REACT_APP_API_URL}getSelectedLocation/scan`
      );
      const data = result.data.data;
      setCityList(data);
    } catch (error) {
    } finally {
    }
  };
  const slugify = (text) => {
    return text
      .toString()
      .toLowerCase()
      .trim()
      .replace(/\s+/g, '-')          
      .replace(/[^\w\-]+/g, '')      
      .replace(/\-\-+/g, '-');
  };
  const deslugify = (slug) =>
  slug.replace(/-/g, ' ').replace(/\b\w/g, c => c.toUpperCase());
  const openBookingPopup = (data) => {
    setSelectedProduct(data);
    getcityList();
    setErrors({});
    setDetailsPopupVisible(false);
    setBookingPopupVisible(true);
    document.body.classList.add("modal-open");
  };

  const closeBookingPopup = () => {
    setBookingPopupVisible(false);
    document.body.classList.remove("modal-open");
    clearForm();
  };
   const [formData, setFormData] = useState({
      name: "",
      phoneNumber: "",
      city: "",
      otp: "",
      isConsent: false,
    });

  const clearForm = () => {
    setFormData({
      name: "",
      phoneNumber: "",
      otp: "",
      isConsent: false,
    });
    setIsSubmit(false);
  };

  const openDetailsPopup = (data) => {
    setSelectedProduct(data);
    setDetailsPopupVisible(true);
    document.body.classList.add("modal-open");
  };

  const closeDetailsPopup = () => {
    setDetailsPopupVisible(false);
    document.body.classList.remove("modal-open");
  };

  const getGalleryData = async () => {
    const galleryResponse = await axios.get(
      `${process.env.REACT_APP_API_URL}gallery`
    );

    const thirdGallery = galleryResponse.data.data.filter(
      (item) => item.gallery_category_id === 32
    );
              let bannerGallery = [];

                  if (city) {
            const slug =  `${base}-${city.toLowerCase()}`;

            bannerGallery = galleryResponse?.data?.data.filter(
              (item) => slugify(item.title) === slug
            );
          }

          // Fallback if nothing matched
          if (!bannerGallery || bannerGallery.length === 0) {
            bannerGallery = galleryResponse?.data?.data.filter(
              (item) => item.id === image_id
            );
          }

    setFirstGallery(bannerGallery[0]);
    setThirdGallery(thirdGallery);
    setGalleryData(galleryResponse.data.data);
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
        axios.get(
          `${process.env.REACT_APP_API_URL}productsListingByCatgeory/aligners`
        ),
        axios.get(
          `${process.env.REACT_APP_API_URL}productReviewByCatgeory/${pid}`
        ),
         axios.get(`${process.env.REACT_APP_API_URL}categoryDataBySlug/aligners`),
        axios.get(`${process.env.REACT_APP_API_URL}cms`),
       
      ]);

      setProductsData(productListingResponse.data.data);
      setProductReviewData(productReviewResponse.data.data);
      setProductCategoryData(productCategoryResponse.data.data[0]);
      // const cmsData = cmsResponse.data.data.filter(
      //   (item) => item.slug === "aligners-cost"
      // );
      
      let data = cmsResponse.data.data.find((item) => item.slug === slug);

      // if (!data && city && sublocation) {
      //   const citySlug = `${base}-${city.toLowerCase()}`;
      //   data = cmsResponse.data.data.find((item) => item.slug === citySlug);
      // }

      // Fallback to main page if city page not found
      // if (!data && city) {
      //   data = cmsResponse.data.data.find((item) => item.slug === base);
      // }

      // Set data or handle 404
      if (data) {
        setAlignersNearMeCms(data);
      } else {
        console.error(`No CMS page found for slug: ${slug}`);
        setAlignersNearMeCms(null);
      }
      
    } catch (error) {
      console.error("Error fetching data:", error);
    } finally {
      setLoading(false);
    }
  };
  //  console.log("The Mentioned Slug is :",slug);
  //  console.log("Cms data of this :",alignersNearMeCms);
  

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
  const currentPageUrl = window.location.href;

 

  return (
    <>
       <style>
      {`table{width:100%;border-collapse:collapse;margin:20px 0;font-size:18px;text-align:left}th,td{border:1px solid #ddd;padding:10px}th{background-color:#f4f4f4;font-weight:bold}tbody tr:first-child td{font-weight:bold}tr:nth-child(even){background-color:#f9f9f9}tr:hover{background-color:#f1f1f1;transition:background-color .3s ease-in-out}@media (max-width:768px){div[id^="content"]{overflow-x:auto;display:block}div[id^="content"] table{width:100%;max-width:600px;border-collapse:collapse}td{font-size:14px}}
`}
    </style>
      <Header />
      <DynamicWebPageSchema pageType="aligners-near-me" data={{city}} />

      {loading ? (
        <Loading />
      ) : !loading && (!alignersNearMeCms || alignersNearMeCms.length === 0) ? (
       <PageNotFound />
      ) : (
        <>
         <MetaTags
        title={alignersNearMeCms.meta_tag_title}
        description={alignersNearMeCms.meta_tag_description}
        keywords={alignersNearMeCms.meta_tag_keyword}
        url={currentPageUrl}
      />
          <div className="pgProduct tbc-wrapper ac-wrapper">
            <section className="topbanner">
              <div className="pc">
                <img
                  className="img-desktop"
                  src={firstGallery?.image_url}
                  alt={firstGallery?.img_alt_text}
                  title={firstGallery?.img_title}
                />
                <img
                  className="img-mobile"
                  src={firstGallery?.mobile_img_url}
                  alt={firstGallery?.img_alt_text}
                  title={firstGallery?.img_title}
                />
              </div>

              {/* <div className="container">
                <h1>{productCategoryData?.productpage_heading}</h1>
              </div> */}
              <div className="call-back-form">
              <BookingAlignerCost />
              </div>
                
            </section>

            
            <section className="breadcrumbs" id="sec0">
                    <div className="container clearfix">
                      <div className="dv">
                        <Link to="/">Home</Link>
                      </div>
                      <div className="dv">
                        <a href="/aligners-near-me">Aligners Near Me</a>
                      </div>
                      {city && 
                      <div className="dv">
                        {deslugify(city)}
                      </div>
                      }
                    </div>
                  </section>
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

           
        </>
      )}
      <Footer />
    </>
  );
};

export default AlignersNearMeCity;
