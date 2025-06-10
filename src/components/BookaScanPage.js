import React, { useEffect, useState, useRef,Suspense } from "react";
import LazyLoad from 'react-lazyload';

import { Link } from "react-router-dom";
import { Swiper, SwiperSlide } from "swiper/react";
import axios from "axios";

import "swiper/css";
import "swiper/css/effect-fade";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "swiper/css/autoplay";
import "./BookaScanPage.css";
import Faq from "./Faq.js"; // Import the Popup component

import { Navigation, Pagination, Autoplay } from "swiper/modules";
import { useConfig } from "./ConfigContext.js";


const Header = React.lazy(() => import("./layouts/Header.js"));
const Footer = React.lazy(() => import("./layouts/Footer.js"));
const Loading = React.lazy(() => import("./Loading.js"));
const BookingScanPopup = React.lazy(() => import("./BookingScanPopup.js"));
const MetaTags = React.lazy(() => import("./MetaTags.js"));


const Home = () => {
  const [windowWidth, setWindowWidth] = useState(window.innerWidth);
  const [popupVisible, setPopupVisible] = useState(false);
  const [bookingPopupVisible, setBookingPopupVisible] = useState(true);
  const [cms, setCms] = useState([]);
  const [blog, setBlog] = useState([]);
  const [firstGallery, setFirstGallery] = useState([]);
  const [secondGallery, setSecondGallery] = useState([]);
  const [thirdGallery, setThirdGallery] = useState([]);
  const [loading, setLoading] = useState(true);
  const [videoUrl, setVideoUrl] = useState(null);
  const videoRef = useRef(null);
  const { productTypeData } = useConfig();
  const [beforeAfterData, setBeforeAfterData] = useState([]);

  useEffect(() => {
    const handleResize = () => setWindowWidth(window.innerWidth);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  

  useEffect(() => {
    const scrollToTop = () => {
      setTimeout(() => {
        window.scrollTo(0, 0);
      }, 100);
    };
    scrollToTop();
  }, []);

  const fetchData = async () => {
    try {
      const [
        cmsResponse,
        galleryResponse,
        blogResponse,
        beforeAfterDataResponse,
      ] = await Promise.all([
        axios.get(`${process.env.REACT_APP_API_URL}cms`),
        axios.get(`${process.env.REACT_APP_API_URL}gallery`),
        axios.get(`${process.env.REACT_APP_API_URL}randomBlog`),
        axios.get(`${process.env.REACT_APP_API_URL}GetBeforeAfterGalleryData/3`),
      ]);

      const cmsData = cmsResponse.data.data.filter((item) => item.slug === "home-page");
      const blogData = blogResponse?.data?.data;
      const galleryData = galleryResponse?.data?.data;
      const beforeAfter = beforeAfterDataResponse?.data?.data;

      const firstGalleryData = galleryData?.filter((item) => item.gallery_category_id === 1);
      const secondGalleryData = galleryData?.filter((item) => item.gallery_category_id === 2);
      const thirdGalleryData = galleryData?.filter((item) => item.gallery_category_id === 32);

      setCms(cmsData);
      setBlog(blogData);
      setFirstGallery(firstGalleryData);
      setSecondGallery(secondGalleryData);
      setThirdGallery(thirdGalleryData);
      setBeforeAfterData(beforeAfter);
    } catch (error) {
      console.error("Error fetching data:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const BannerSlide = ({ data }) => {
    const { image_url, mobile_img_url, img_title,img_alt_text,title } = data;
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

    useEffect(() => {
      // Create a preload link element
      const link = document.createElement('link');
      link.rel = 'preload';
      link.as = 'image';
      link.href = updatedSrc;
      
      // Append it to the head
      document.head.appendChild(link);
      
      // Clean up
      return () => {
        document.head.removeChild(link);
      };
    }, [updatedSrc]);

    return (
      <Suspense fallback={()=><div></div>}>
      <div className="item">
        <div className="pc">
        <LazyLoad height={420} offset={100}>
          <img
            src={updatedSrc}
            alt={img_alt_text}
            title={img_title}
            loading="lazy"
            width="420"
            height="420"
            style={{ maxWidth: '100%', height: 'auto' }} 
            srcSet={`${updatedSrc}?w=320 320w, ${updatedSrc}?w=480 480w, ${updatedSrc}?w=768 768w, ${updatedSrc}?w=1024 1024w`}
            sizes="(max-width: 480px) 320px, (max-width: 768px) 480px, (max-width: 1024px) 768px, 1024px"
          />
        </LazyLoad>
        </div>
        <div className="tx" dangerouslySetInnerHTML={{ __html: title }} />
      </div>
      </Suspense>
    );
  };

  const openPopupVideo = (url) => {
    setVideoUrl(url);
    setPopupVisible(true);
  };

  useEffect(() => {
    const handleCanPlayThrough = () => {
      if (videoRef.current && popupVisible) {
        videoRef.current
          .play()
          .catch((error) => {
            console.error("Video playback failed: ", error.message);
          });
      }
    };

    videoRef.current?.addEventListener("canplaythrough", handleCanPlayThrough);

    return () => {
      videoRef.current?.removeEventListener("canplaythrough",handleCanPlayThrough);
    };
  }, [popupVisible, videoUrl]);

  const closePopupVideo = () => {
    if (videoRef.current) {
      videoRef.current.pause();
    }
    setPopupVisible(false);
  };

  const handleBodyClick = (event) => {
    if (!event.target.closest(".popup_video")) {
      if (videoRef.current) {
        videoRef.current.pause();
      }
    }
  };

  useEffect(() => {
    document.body.addEventListener("click", handleBodyClick);
    return () => {
      document.body.removeEventListener("click", handleBodyClick);
    };
  }, []);

  const currentPageUrl = window.location.href;

  return (
    <>
    <Suspense fallback={<div></div>}>
      <MetaTags
        title={cms[0]?.meta_tag_title}
        description={cms[0]?.meta_tag_description}
        keywords={cms[0]?.meta_tag_keyword}
        url={currentPageUrl}
      />
      <Header />
      {loading ? (
        <Loading />
      ) : (
        <>
        <div className="book-scan-page"> 
        <h1>Book an Appointment at Whistle Clinic Near You</h1>
{bookingPopupVisible && (
    
        <BookingScanPopup
          isOpen={bookingPopupVisible} 
          onClose={() => setBookingPopupVisible(false)}
          bookScanPage = {true} 
        />
       
      )}
          
         
          <div className="pgProduct">
           <Faq faqCategoryId={8} sectionId="sec10" />
           </div>
            </div>
        </>
      )}
      
      <Footer />
      </Suspense>
    </>
  );
};

export default Home;
