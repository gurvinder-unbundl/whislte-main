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
import "swiper/css";
import "swiper/css/effect-fade";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "swiper/css/autoplay";
import Faq from "./Faq.js";
import MetaTags from "./MetaTags.js";
import DynamicWebPageSchema from "./Schema/DynamicWebpageSchema.js";
import ProductsDetailsTable from "./ProductsDetailsTable.js";

const AlignerCost = () => {
  const [loading, setLoading] = useState(true); // Initialize loading as true
  const [productsData, setProductsData] = useState([]);
  const [productCategoryData, setProductCategoryData] = useState([]);
  const [thirdGallery, setThirdGallery] = useState([]);
  const [firstGallery, setFirstGallery] = useState([]);
  const [galleryData, setGalleryData] = useState([]);
  const [productReviewData, setProductReviewData] = useState([]);
  const [alignerCostCms, setAlignerCostCms] = useState(null); // Initialize as null
  const topNavRef = useRef(null);
  const { city } = useParams();
  const slug = "aligners";

  useEffect(() => {
    const scrollToTop = () => {
      setTimeout(() => {
        window.scrollTo(0, 0);
      }, 100);
    };
    scrollToTop();
  }, []);

  const slugify = (text) => {
    return text
      .toString()
      .toLowerCase()
      .trim()
      .replace(/\s+/g, "-")
      .replace(/[^\w\-]+/g, "")
      .replace(/\-\-+/g, "-");
  };

  const getGalleryData = async () => {
    try {
      const galleryResponse = await axios.get(`${process.env.REACT_APP_API_URL}gallery`);
      const thirdGallery = galleryResponse.data.data.filter(
        (item) => item.gallery_category_id === 32
      );
      let bannerGallery = [];

      if (city) {
        bannerGallery = galleryResponse.data.data.filter(
          (item) => slugify(item.title) === `aligners-cost-${city.toLowerCase()}`
        );
      }

      if (bannerGallery.length === 0) {
        bannerGallery = galleryResponse.data.data.filter(
          (item) => item.id === 215
        );
      }

      setFirstGallery(bannerGallery[0] || null);
      setThirdGallery(thirdGallery);
      setGalleryData(galleryResponse.data.data);
    } catch (error) {
      console.error("Error fetching gallery data:", error);
    }
  };

  const fetchData = async () => {
    try {
      setLoading(true);
      const [
        productListingResponse,
        productReviewResponse,
        cmsResponse,
      ] = await Promise.all([
        axios.get(`${process.env.REACT_APP_API_URL}productsListingByCatgeory/${slug}`),
        axios.get(`${process.env.REACT_APP_API_URL}productReviewByCatgeory/2`),
        axios.get(`${process.env.REACT_APP_API_URL}cms`),
      ]);

      setProductsData(productListingResponse.data.data || productsDataStatic);
      setProductReviewData(productReviewResponse.data.data || []);

      let cmsData = null;
      if (city) {
        cmsData = cmsResponse.data.data.find(
          (item) => item.slug === `aligners-cost-${city.toLowerCase()}`
        );
      }
      if (!cmsData) {
        cmsData = cmsResponse.data.data.find(
          (item) => item.slug === "aligners-cost"
        );
      }
      setAlignerCostCms(cmsData || null);
    } catch (error) {
      console.error("Error fetching data:", error);
      setAlignerCostCms(null); // Ensure null on error
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const fetchAllData = async () => {
      await Promise.all([getGalleryData(), fetchData()]);
    };
    fetchAllData();
  }, [slug, city]);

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
    return () => window.removeEventListener("scroll", handleScroll);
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

  const productsDataStatic = [
    {
      name: "Whistle Go",
      current_price: 87400,
      treatment_duration: "6 Months",
      product_category_id: 1,
      plan_details: "Minor adjustments for mild cases such as slight over-lapping of teeth, minimal rotations, or minor shifts in alignment.",
    },
    {
      name: "Whistle Plus",
      current_price: 101400,
      treatment_duration: "12 Months",
      product_category_id: 2,
      plan_details: "Moderate misalignment cases such as noticeable crowding, gaps, or rotated teeth, moderate crowding, or a visible bite issue.",
    },
    {
      name: "Whistle MAX",
      current_price: 153500,
      treatment_duration: "20 Months",
      product_category_id: 2,
      plan_details: "Complex cases that involve significant over-lapping, gaps, or jaw discrepancies, including pronounced crowding, underbite, or open bite.",
    },
  ];

  if (productsData.length === 0) {
    setProductsData(productsDataStatic);
  }

  return (
    <>
     <style>
      {`table{width:100%;border-collapse:collapse;margin:20px 0;font-size:18px;text-align:left}th,td{border:1px solid #ddd;padding:10px}th{background-color:#f4f4f4;font-weight:bold}tbody tr:first-child td{font-weight:bold}tr:nth-child(even){background-color:#f9f9f9}tr:hover{background-color:#f1f1f1;transition:background-color .3s ease-in-out}@media (max-width:768px){div[id^="content"]{overflow-x:auto;display:block}div[id^="content"] table{width:100%;max-width:600px;border-collapse:collapse}td{font-size:14px}}
`}
    </style>
      {alignerCostCms && (
        <MetaTags
          title={alignerCostCms.meta_tag_title || "Aligner Cost"}
          description={alignerCostCms.meta_tag_description || ""}
          keywords={alignerCostCms.meta_tag_keyword || ""}
          url={currentPageUrl}
        />
      )}
      <Header />
      {alignerCostCms && <DynamicWebPageSchema pageType="aligners-cost" data={{city}} />}

      {loading ? (
        <Loading />
      ) : !alignerCostCms ? (
        <PageNotFound />
      ) : (
        <div className="pgProduct ac-wrapper">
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
            <div className="call-back-form">
              <BookingAlignerCost />
            </div>
          </section>

          <section className="breadcrumbs" id="sec1">
            <div className="container clearfix">
              <div className="dv">
                <Link to="/">Home</Link>
              </div>
              <div className="dv">{alignerCostCms?.title}</div>
            </div>
          </section>

          <section className="section sec1 hp_sec3" id="sec2">
            <div
              className="container"
              dangerouslySetInnerHTML={{ __html: alignerCostCms?.subhedding1 }}
            />
          </section>

          <section id="sec3" className="section sec2">
            <div className="container">
              <ProductsDetailsTable productsData={productsData} />
            </div>
          </section>

          <section id="sec4" className="section sec3">
            <div
              className="container"
              dangerouslySetInnerHTML={{ __html: alignerCostCms?.subhedding2 }}
            />
          </section>

          <section id="sec5" className="section sec4">
            <div
              className="container clearfix"
              dangerouslySetInnerHTML={{ __html: alignerCostCms?.subhedding3 }}
            />
          </section>

          <section id="sec7" className="section sec6">
            <div
              className="container"
              dangerouslySetInnerHTML={{ __html: alignerCostCms?.subhedding4 }}
            />
          </section>

          <section id="sec8" className="section sec6">
            <div
              className="container"
              dangerouslySetInnerHTML={{ __html: alignerCostCms?.content }}
            />
            <div className="container">
              <Swiper
                pagination={{ clickable: true }}
                loop={false}
                breakpoints={{
                  0: { slidesPerView: 1.2, spaceBetween: 16 },
                  767: { slidesPerView: 2.5, spaceBetween: 20 },
                  980: { slidesPerView: 3, spaceBetween: 30 },
                }}
                className="mySwiper"
              >
                {productReviewData.map((review, index) => (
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
                      <div className="star-rating">
                        <StarRatings
                          rating={parseFloat(review.rating)}
                          starRatedColor="#ffcc35"
                          numberOfStars={5}
                          starDimension="22px"
                          starSpacing="3px"
                          name="rating"
                        />
                      </div>
                      <div className="clear"></div>
                      <div className="tx">{review.review}</div>
                    </div>
                  </SwiperSlide>
                ))}
              </Swiper>
            </div>
          </section>

          <Faq faqCategoryId={6} sectionId="sec10" />
        </div>
      )}
      <Footer />
    </>
  );
};

export default AlignerCost;