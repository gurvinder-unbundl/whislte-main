import React, { useEffect, useState, useRef,useMemo } from "react";
import HeaderLanding from "./layouts/HeaderLanding";
import Loading from "./Loading.js";
import StarRatings from "react-star-ratings";

import axios from "axios";
import "../LandingPagenew.css";
import "./HomeAppointment.css";
import Faq from "./Faq.js";
import { Swiper, SwiperSlide } from "swiper/react";

// Import Swiper styles
import "swiper/css";
import "swiper/css/effect-fade";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "swiper/css/autoplay";
import PageNotFound from "./PageNotFound.js";
import BookingHomeAppointment from "./BookingHomeAppointment.js"
import ModalComponent from "./ModalComponent.js";


const LandingPagenew = () => {
  const [loading, setLoading] = useState(false);
  const [firstGallery, setFirstGallery] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [productReviewData, setProductReviewData] = useState([]);

 
  
  

  const alignerData = {
  imageUrl: firstGallery && firstGallery[0] ? firstGallery[0].image_url : "",
  heading: "Whistle Aligners Consult at Home",
  subtitle: "3D Smile Assessment by our top most doctors at the comfort of your home",
  rating: {
    value: 4.9,
    count: "17k",
  },
 correction: {
  title: "Why do you need ",
  highlight: "Smile Correction",
  images: [
    { url: "/landingimg/crowding.png", name: "Crowding" },
    { url: "/landingimg/crossbite.png", name: "Crossbite" },
    { url: "/landingimg/spacing.png", name: "Spacing" },
    { url: "/landingimg/overjet.png", name: "Overjet" },
    { url: "/landingimg/crowding.png", name: "Crowding" },
    { url: "/landingimg/crossbite.png", name: "Crossbite" },
    { url: "/landingimg/spacing.png", name: "Spacing" },
    { url: "/landingimg/overjet.png", name: "Overjet" },
  ],
},
  features: [
    "Nearly invisible, pain-free aligners",
    "Easy to wear, with no food restrictions",
    "Faster and superior results",
    "Unlimited aligners till you achieve your dream smile",
    "Achieve your ideal smile & jawline",
  ],
 doctorVisit: {
  heading: "What to expect when doctor comes home?",
  points: [
    {
      text: "Consultation with Experienced Orthodontists",
      imageUrl: "https://whistlecontent.s3.ap-south-1.amazonaws.com/s3gallery/1747211126_image_3.png",
    },
    {
      text: "AI-Enabled 3D Teeth Scan",
      imageUrl: "https://whistlecontent.s3.ap-south-1.amazonaws.com/s3gallery/1747211144_image.png",
    },
    {
      text: "Personalised treatment plan to show your teeth movement",
      imageUrl: "https://whistlecontent.s3.ap-south-1.amazonaws.com/s3gallery/1747215594_image_%281%29.png",
    },
  ],
},

};

  const headingText = 'Book 3D Teeth Scan';
  const headingSubText = 'Free till 31<sup>st</sup> August*'
  const consentText = 'I hereby consent to receive calls / messages from Whistle and its partners and override DND settings.';
 const data = [
  {
    feature: "Transparent Pricing",
    whistle: true,
    otherAligners: false,
    braces: false
  },
  {
    feature: "Treatment at 600+ Clove Dental Clinic",
    whistle: true,
    otherAligners: false,
    braces: false
  },
  {
    feature: "Complimentary Orthodontist Consultation",
    whistle: true,
    otherAligners: false,
    braces: false
  },
  {
    feature: "AI 3D Teeth Scan",
    whistle: true,
    otherAligners: false,
    braces: false
  },
  {
    feature: "No Cost EMI",
    whistle: true,
    otherAligners: true,
    braces: false
  },
  {
    feature: "Unlimited Aligners",
    whistle: true,
    otherAligners: false,
    braces: false
  },
  {
    feature: "Orthodontist Led Treatment",
    whistle: true,
    otherAligners: false,
    braces: true
  },
  {
    feature: "Advanced Aligner Material",
    whistle: true,
    otherAligners: false,
    braces: false
  },
  {
    feature: "Faster Treatment Duration",
    whistle: true,
    otherAligners: false,
    braces: false
  }
];


  const fetchData = async () => {
    try {
      setLoading(true);
     
   
    const reviewData =  await axios.get(
          `${process.env.REACT_APP_API_URL}productReviewByCatgeory/${2}`
        );
 setProductReviewData(reviewData.data.data);
    } catch (error) {
      console.error("Error fetching data:", error);
    } finally {
      setLoading(false);
    }
  };
  const getGalleryData = async () => {
      const galleryResponse = await axios.get(
        `${process.env.REACT_APP_API_URL}gallery`
      );
  
      const GalleryData = galleryResponse.data.data.filter(
        (item) => item.id === 248
      );
     
  
      setFirstGallery(GalleryData);
  
    };



 console.log("Image Hai ye", firstGallery);
 






  


 
  useEffect(() => {
    fetchData();
    getGalleryData();
  }, []);




const rightScrollRef = useRef(null);

useEffect(() => {
  if (window.innerWidth < 768) return;

  const el = rightScrollRef.current;
  if (!el) return;

  const lockBodyScroll = () => {
    document.body.style.overflow = "hidden";
  };

  const unlockBodyScroll = () => {
    document.body.style.overflow = "";
  };

  const handleScroll = () => {
    const scrollTop = el.scrollTop;
    const scrollHeight = el.scrollHeight;
    const clientHeight = el.clientHeight;

    const fullyScrolled = scrollTop + clientHeight >= scrollHeight - 2;

    if (fullyScrolled) {
      unlockBodyScroll();
    } else {
      lockBodyScroll();
    }
  };

  const checkInitialScrollState = () => {
    const scrollTop = el.scrollTop;
    const scrollHeight = el.scrollHeight;
    const clientHeight = el.clientHeight;

    const fullyScrolled = scrollTop + clientHeight >= scrollHeight - 2;

    if (fullyScrolled) {
      unlockBodyScroll();
    } else {
      lockBodyScroll();
    }
  };

  checkInitialScrollState();
  el.addEventListener("scroll", handleScroll);

  return () => {
    el.removeEventListener("scroll", handleScroll);
    unlockBodyScroll();
  };
}, [alignerData]);



  return (
    <>
      <HeaderLanding />
      { loading ? (
        <Loading />
      ) : Object.keys(alignerData).length === 0? (<PageNotFound />): (
        <>
          
          

          <section className="aligner-container">
      {/* Left Image */}
      <div className="aligner-left">
        <img
          src={alignerData.imageUrl}
          alt="Dental scan"
          className="aligner-image"
        />
      </div>

      {/* Right Content */}
      <div className="aligner-right">
        <div className="aligner-scroll" ref={rightScrollRef}>
           <h2>{alignerData.heading}</h2>
          <p className="subtitle">{alignerData.subtitle}</p>

          <div className="rating">
            <span className="star">
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M8 0.391113L10.4453 5.43645L16 6.20378L11.9573 10.0891L12.944 15.6084L8 12.9638L3.05533 15.6084L4.04267 10.0891L0 6.20378L5.55467 5.43645L8 0.391113Z" fill="#FAEA12"/>
              </svg>
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M8 0.391113L10.4453 5.43645L16 6.20378L11.9573 10.0891L12.944 15.6084L8 12.9638L3.05533 15.6084L4.04267 10.0891L0 6.20378L5.55467 5.43645L8 0.391113Z" fill="#FAEA12"/>
              </svg>
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M8 0.391113L10.4453 5.43645L16 6.20378L11.9573 10.0891L12.944 15.6084L8 12.9638L3.05533 15.6084L4.04267 10.0891L0 6.20378L5.55467 5.43645L8 0.391113Z" fill="#FAEA12"/>
              </svg>
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M8 0.391113L10.4453 5.43645L16 6.20378L11.9573 10.0891L12.944 15.6084L8 12.9638L3.05533 15.6084L4.04267 10.0891L0 6.20378L5.55467 5.43645L8 0.391113Z" fill="#FAEA12"/>
              </svg>
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M0.294088 7.08215C0.164515 6.9727 0.0717602 6.82604 0.0284153 6.66207C-0.0149297 6.49809 -0.0067645 6.32475 0.0518024 6.16558C0.100647 6.00192 0.199138 5.85749 0.333653 5.75225C0.468168 5.64701 0.632059 5.58617 0.80266 5.57815L5.14095 5.17815C5.20844 5.17761 5.27429 5.15729 5.33035 5.11971C5.38641 5.08213 5.43023 5.02894 5.45637 4.96672L7.20037 1.089C7.32152 0.759861 7.63695 0.571289 8.00037 0.571289C8.16873 0.574396 8.33287 0.624524 8.47424 0.71601C8.61561 0.807495 8.72857 0.936692 8.80037 1.089L10.5444 4.96672C10.5935 5.08443 10.7147 5.15529 10.8598 5.17815L15.1981 5.57815C15.5615 5.601 15.8267 5.83643 15.9489 6.16558C16.0701 6.47186 15.9729 6.82386 15.7067 7.05929L12.4107 9.87986C12.3619 9.92342 12.3252 9.97878 12.304 10.0406C12.2828 10.1024 12.2778 10.1687 12.2895 10.233L13.2347 14.3701C13.2712 14.5323 13.2583 14.7016 13.1979 14.8564C13.1374 15.0111 13.032 15.1443 12.8952 15.2387C12.7489 15.3491 12.5699 15.4074 12.3867 15.4044C12.2341 15.3987 12.0849 15.3584 11.9501 15.2867L8.19466 13.1713C8.14666 13.1244 8.07352 13.1244 8.00037 13.1244C7.92837 13.1244 7.88037 13.1473 7.80723 13.1701L4.0518 15.3107C3.73637 15.4753 3.37295 15.4753 3.08152 15.2627C2.94343 15.1696 2.83706 15.0365 2.77661 14.8813C2.71616 14.7261 2.70452 14.5561 2.74323 14.3941L3.68837 10.257C3.69852 10.1926 3.69278 10.1266 3.67167 10.0649C3.65056 10.0031 3.61471 9.94747 3.56723 9.90272L0.294088 7.08215ZM8.55695 12.513L12.3135 14.6524C12.3867 14.6981 12.4347 14.6753 12.4598 14.6524C12.4827 14.6524 12.5318 14.6056 12.5078 14.5347L11.5627 10.3976C11.5237 10.2048 11.5368 10.0051 11.6007 9.8191C11.6646 9.63308 11.7769 9.46746 11.9261 9.33929L15.1981 6.54157C15.2461 6.51872 15.2209 6.44786 15.2209 6.425C15.2209 6.377 15.1981 6.33015 15.1249 6.33015L10.7889 5.93129C10.592 5.90983 10.4038 5.83813 10.2425 5.72306C10.0812 5.60799 9.9522 5.45341 9.8678 5.27415L8.12152 1.39415C8.09752 1.32329 8.02437 1.32329 8.00037 1.32329V12.3484C8.19466 12.3484 8.3878 12.4193 8.55695 12.513Z" fill="#FAEA12"/>
              </svg>
            </span>
            <span className="rating-value">{alignerData.rating.value}</span>
            <span className="rating-count">({alignerData.rating.count})</span>
          </div>
           <BookingHomeAppointment  headingText={headingText} consentText={consentText} headingSubText={headingSubText}  />
         
           {/* <a href="#Form" className="home-appointment-mobile book-btn">
            Book at home appointment
          </a> */}

          <div className="correction-box scroller" data-speed="fast" data-animated="true">
            <h3>
              {alignerData.correction.title}
              <span className="highlight">{alignerData.correction.highlight}</span>?
            </h3>
            <div className="scroller_parent">
           <div className="correction-images scroller__inner">
            {alignerData.correction.images.map((item, idx) => (
              <div className="correction-item" key={idx}>
                <img src={item.url} alt={item.name} className="correction-img" />
                <div className="correction-label">{item.name}</div>
              </div>
            ))}
          </div>
          </div>
          </div>

          <div className="features">
            <h2>Why choose Aligners?</h2>
            <ul>
              {alignerData.features.map((item, idx) => (
                <li key={idx}>
                <span className="tick"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
                <g clip-path="url(#clip0_435_4352)">
                <g clip-path="url(#clip1_435_4352)">
                <path d="M24 12C24 5.37258 18.6274 0 12 0C5.37258 0 0 5.37258 0 12C0 18.6274 5.37258 24 12 24C18.6274 24 24 18.6274 24 12Z" fill="#BEF5E5"/>
                <path d="M17.3327 8L9.99936 15.3333L6.66602 12" stroke="#075745" stroke-width="1.5" stroke-linecap="square"/>
                </g>
                </g>
                <defs>
                <clipPath id="clip0_435_4352">
                <rect width="24" height="24" fill="white"/>
                </clipPath>
                <clipPath id="clip1_435_4352">
                <rect width="24" height="24" fill="white"/>
                </clipPath>
                </defs>
                </svg></span> <span className="tick-desc" >{item}</span></li>
              ))}
            </ul>
          </div>
         
          <div className="doctor-info">
            <h2>{alignerData.doctorVisit.heading}</h2>
            <ul>
              {alignerData.doctorVisit.points.map((point, idx) => (
                 <li key={idx} className="doctor-point-item">
                  <img src={point.imageUrl} alt={`Point ${idx + 1}`} className="doctor-point-icon" />
                  <span>{point.text}</span>
                </li>
              ))}
            </ul>
          </div>
           <BookingHomeAppointment  headingText={headingText} consentText={consentText} headingSubText={headingSubText}  />
        </div>
      </div>
    </section>
          
          {/* <section className="lp2-sec2">
            <div class="lp2-s2-container inline-space-lp2">
              <div class="s2-box">
                <div class="s2-data1">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="56"
                    height="56"
                    viewBox="0 0 56 56"
                    fill="none"
                  >
                    <path
                      d="M45.0237 10.9763C40.6689 6.62148 34.65 3.925 28 3.925C21.35 3.925 15.3311 6.62148 10.9763 10.9763C6.62148 15.3311 3.925 21.35 3.925 28C3.925 34.65 6.62148 40.6689 10.9763 45.0237C15.3311 49.3785 21.35 52.075 28 52.075C34.65 52.075 40.6689 49.3785 45.0237 45.0237C49.3785 40.6689 52.075 34.65 52.075 28C52.075 21.35 49.3785 15.3311 45.0237 10.9763ZM22.8267 11.2797C22.4058 11.2797 22.0297 11.4483 21.7496 11.7283C21.4751 12.0029 21.301 12.3843 21.301 12.8053V21.3117H12.7947C12.3738 21.3117 11.9977 21.4803 11.7176 21.7603C11.4431 22.0349 11.269 22.4163 11.269 22.8373V33.1893C11.269 33.6102 11.4376 33.9863 11.7176 34.2664C11.9922 34.5409 12.3736 34.715 12.7947 34.715H21.301V43.2213C21.301 43.6422 21.4696 44.0183 21.7496 44.2984C22.0242 44.5729 22.4056 44.747 22.8267 44.747H33.1787C33.5995 44.747 33.9757 44.5784 34.2557 44.2984C34.5357 44.0183 34.7043 43.6422 34.7043 43.2213V34.715H43.2107C43.6315 34.715 44.0077 34.5464 44.2877 34.2664C44.5623 33.9918 44.7363 33.6104 44.7363 33.1893V22.8373C44.7363 22.4165 44.5677 22.0403 44.2877 21.7603C44.0131 21.4857 43.6317 21.3117 43.2107 21.3117H34.7043V12.8053C34.7043 12.3845 34.5357 12.0083 34.2557 11.7283C33.9811 11.4537 33.5997 11.2797 33.1787 11.2797H22.8267ZM22.8267 12.555H33.1787C33.2419 12.555 33.3034 12.5828 33.3496 12.629C33.3959 12.6753 33.4237 12.7367 33.4237 12.8V21.9413C33.4237 22.2921 33.7079 22.5763 34.0587 22.5763H43.2C43.2633 22.5763 43.3247 22.6041 43.371 22.6504C43.4172 22.6966 43.445 22.7581 43.445 22.8213V33.1733C43.445 33.2366 43.4172 33.2981 43.371 33.3443C43.3247 33.3905 43.2633 33.4183 43.2 33.4183H34.0587C33.7079 33.4183 33.4237 33.7026 33.4237 34.0533V43.1947C33.4237 43.2579 33.3959 43.3194 33.3496 43.3656C33.3034 43.4119 33.2419 43.4397 33.1787 43.4397H22.8267C22.7634 43.4397 22.7019 43.4119 22.6557 43.3656C22.6095 43.3194 22.5817 43.2579 22.5817 43.1947V34.0533C22.5817 33.7026 22.2974 33.4183 21.9467 33.4183H12.8053C12.7421 33.4183 12.6806 33.3905 12.6344 33.3443C12.5881 33.2981 12.5603 33.2366 12.5603 33.1733V22.8213C12.5603 22.7581 12.5881 22.6966 12.6344 22.6504C12.6806 22.6041 12.7421 22.5763 12.8053 22.5763H21.9467C22.2974 22.5763 22.5817 22.2921 22.5817 21.9413V12.8C22.5817 12.7367 22.6095 12.6753 22.6557 12.629C22.7019 12.5828 22.7634 12.555 22.8267 12.555ZM28 5.20567C34.2993 5.20567 39.9978 7.75719 44.123 11.8824C48.2481 16.0075 50.7997 21.706 50.7997 28.0053C50.7997 34.3047 48.2481 40.0031 44.123 44.1283C39.9978 48.2535 34.2993 50.805 28 50.805C21.7007 50.805 16.0022 48.2535 11.877 44.1283C7.75186 40.0031 5.20033 34.3047 5.20033 28.0053C5.20033 21.706 7.75186 16.0075 11.877 11.8824C16.0022 7.75719 21.7007 5.20567 28 5.20567Z"
                      fill="black"
                      stroke="black"
                      stroke-width="0.15"
                    />
                  </svg>
                </div>
                <div class="s2-data2">
                  <h3>500+</h3>
                  <p>Clove Dental Clinics</p>
                </div>
              </div>
              <div class="s2-box">
                <div class="s2-data1">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="57"
                    height="56"
                    viewBox="0 0 57 56"
                    fill="none"
                  >
                    <path
                      d="M28.5 51.9C15.3212 51.9 4.6 41.1788 4.6 28C4.6 14.8212 15.3212 4.1 28.5 4.1C41.6788 4.1 52.4 14.8212 52.4 28C52.4 41.1788 41.6788 51.9 28.5 51.9ZM28.5 5.9C16.3148 5.9 6.4 15.8148 6.4 28C6.4 40.1832 16.3148 50.1 28.5 50.1C40.6832 50.1 50.6 40.1832 50.6 28C50.6 15.8148 40.6832 5.9 28.5 5.9Z"
                      fill="black"
                      stroke="#CFF0C4"
                      stroke-width="0.2"
                    />
                    <path
                      d="M28.5 45.9C18.6312 45.9 10.6 37.8688 10.6 28C10.6 27.5032 11.0032 27.1 11.5 27.1C11.9968 27.1 12.4 27.5032 12.4 28C12.4 36.8772 19.6228 44.1 28.5 44.1C37.3772 44.1 44.6 36.8772 44.6 28C44.6 27.5034 45.0051 27.1 45.5 27.1C45.9949 27.1 46.4 27.5034 46.4 28C46.4 37.8688 38.3688 45.9 28.5 45.9Z"
                      fill="black"
                      stroke="#CFF0C4"
                      stroke-width="0.2"
                    />
                    <path
                      d="M23.5 21.9C23.0032 21.9 22.6 21.4968 22.6 21C22.6 19.2908 21.2092 17.9 19.5 17.9C17.7908 17.9 16.4 19.2908 16.4 21C16.4 21.4968 15.9968 21.9 15.5 21.9C15.0032 21.9 14.6 21.4968 14.6 21C14.6 18.2992 16.7992 16.1 19.5 16.1C22.2008 16.1 24.4 18.2992 24.4 21C24.4 21.4968 23.9968 21.9 23.5 21.9Z"
                      fill="black"
                      stroke="#CFF0C4"
                      stroke-width="0.2"
                    />
                    <path
                      d="M41.5 21.9C41.0051 21.9 40.6 21.4966 40.6 21C40.6 19.2908 39.2092 17.9 37.5 17.9C35.7908 17.9 34.4 19.2908 34.4 21C34.4 21.4966 33.9949 21.9 33.5 21.9C33.0051 21.9 32.6 21.4966 32.6 21C32.6 18.2992 34.7992 16.1 37.5 16.1C40.2008 16.1 42.4 18.2992 42.4 21C42.4 21.4966 41.9949 21.9 41.5 21.9Z"
                      fill="black"
                      stroke="#CFF0C4"
                      stroke-width="0.2"
                    />
                  </svg>
                </div>
                <div class="s2-data2">
                  <h3>2 Lakh+</h3>
                  <p>Satisfied Patients</p>
                </div>
              </div>
              <div class="s2-box">
                <div class="s2-data1">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="56"
                    height="56"
                    viewBox="0 0 56 56"
                    fill="none"
                  >
                    <path
                      d="M16.0054 14.6062L16.0053 14.6062C12.6864 17.1905 11.9396 22.0685 14.2963 25.7104C14.3133 25.7368 15.2609 27.2257 16.2526 29.4692C17.2445 31.7131 18.2778 34.7053 18.4725 37.7408C18.4756 37.9127 18.5125 38.8634 18.9363 39.9106C19.3624 40.9634 20.1827 42.1199 21.7563 42.6723C22.4652 43.0006 23.0365 43.1271 23.4965 43.078C23.9633 43.0282 24.3056 42.7984 24.551 42.4399C24.7934 42.0857 24.9403 41.608 25.03 41.0581C25.1199 40.5069 25.1538 39.8742 25.1641 39.2039C25.1718 38.7053 25.1666 38.1873 25.1614 37.6646C25.1525 36.7741 25.1434 35.8702 25.1977 35.0267C25.2838 33.6862 25.529 32.544 26.1588 31.8905L26.1589 31.8906L26.1624 31.8867C26.2407 31.7965 26.3374 31.7241 26.4461 31.6745C26.5548 31.625 26.6729 31.5993 26.7923 31.5993C26.9118 31.5993 27.0299 31.625 27.1386 31.6745C27.2472 31.7241 27.344 31.7965 27.4223 31.8867L27.4222 31.8868L27.4259 31.8905C28.0556 32.5436 28.3011 33.6856 28.3877 35.026C28.4422 35.8698 28.4335 36.7741 28.4248 37.665C28.4198 38.1874 28.4148 38.7051 28.4226 39.2033C28.4331 39.8737 28.467 40.5064 28.557 41.0576C28.6467 41.6075 28.7935 42.0853 29.0358 42.4394C29.281 42.798 29.623 43.0277 30.0894 43.0775C30.549 43.1265 31.1197 42.9998 31.8278 42.6714C33.4016 42.1189 34.2221 40.9624 34.6482 39.9095C35.0715 38.8637 35.1087 37.9141 35.1116 37.7403C35.2405 36.0382 35.5705 34.3573 36.0946 32.7329H37.688C37.8427 32.7329 37.991 32.6715 38.1004 32.5621C38.2098 32.4527 38.2712 32.3044 38.2712 32.1497V28.1423H42.2812C42.4359 28.1423 42.5842 28.0809 42.6936 27.9715C42.803 27.8621 42.8644 27.7138 42.8644 27.5591V22.8664C42.8644 22.7117 42.803 22.5634 42.6936 22.454C42.5842 22.3446 42.4359 22.2832 42.2812 22.2832H40.573C41.0926 18.7206 39.3435 15.5284 36.6224 13.9578C33.8835 12.377 30.1692 12.4436 26.8051 15.4001C26.7848 15.3857 26.768 15.3734 26.7546 15.3636C26.7418 15.3541 26.7322 15.3469 26.7259 15.3422L26.7189 15.3368L26.7187 15.3367C23.3195 12.4009 19.2106 12.1128 16.0054 14.6062ZM30.6325 16.8893C29.6729 16.7408 28.7416 16.448 27.87 16.0212C30.8026 13.6326 33.9309 13.6767 36.2001 15.0655C38.4835 16.4629 39.9069 19.2272 39.39 22.2832H38.2719V18.2764C38.2719 18.1217 38.2104 17.9734 38.1011 17.864C37.9917 17.7547 37.8433 17.6932 37.6887 17.6932H32.9975C32.8429 17.6932 32.6945 17.7547 32.5851 17.864C32.4758 17.9734 32.4143 18.1217 32.4143 18.2764V22.2832H28.4063C28.2516 22.2832 28.1033 22.3446 27.9939 22.454C27.8845 22.5634 27.8231 22.7117 27.8231 22.8664V27.5591C27.8231 27.7138 27.8845 27.8621 27.9939 27.9715C28.1033 28.0809 28.2516 28.1423 28.4063 28.1423H32.4143V32.1491C32.4143 32.3038 32.4758 32.4521 32.5851 32.5615C32.6945 32.6708 32.8429 32.7323 32.9975 32.7323H34.874C34.3805 34.3408 34.0693 35.9999 33.9461 37.6782L33.946 37.6797C33.8814 38.7918 33.5891 39.6485 33.1453 40.2849C32.7018 40.9207 32.1033 41.3419 31.4168 41.5782L31.4163 41.5783C31.2809 41.6256 31.1514 41.6769 31.0309 41.7247C30.9922 41.74 30.9544 41.755 30.9176 41.7694C30.7641 41.8293 30.6286 41.8784 30.5069 41.9054C30.3853 41.9324 30.2862 41.9351 30.2029 41.9101C30.1224 41.886 30.0464 41.8329 29.9754 41.7271C29.8278 41.507 29.7142 41.0776 29.6506 40.2966C29.5875 39.5213 29.5747 38.4173 29.6144 36.8648C29.6225 36.6468 29.6504 35.5855 29.4965 34.3905C29.4195 33.7923 29.2966 33.1581 29.1016 32.5781C28.907 31.9995 28.6386 31.4683 28.2666 31.0817C28.0796 30.8772 27.852 30.7139 27.5984 30.6021C27.3444 30.4901 27.0699 30.4322 26.7923 30.4322C26.5148 30.4322 26.2402 30.4901 25.9862 30.6021C25.7327 30.7139 25.5051 30.8772 25.3181 31.0817C24.9457 31.4684 24.6771 31.9996 24.4825 32.5781C24.2874 33.158 24.1644 33.792 24.0874 34.3898C23.9336 35.5838 23.9619 36.6434 23.9702 36.8591C24.0098 38.4122 23.9963 39.5165 23.9324 40.2922C23.8681 41.0735 23.7536 41.5032 23.6055 41.7236C23.5343 41.8296 23.4579 41.883 23.3773 41.9073C23.2939 41.9324 23.1948 41.9298 23.0736 41.9031C22.9522 41.8763 22.8172 41.8275 22.6645 41.7679C22.6274 41.7534 22.5893 41.7383 22.5503 41.7229C22.4308 41.6755 22.3026 41.6247 22.1686 41.578L22.1682 41.5778C20.8129 41.1116 19.7589 39.8993 19.6387 37.6798L19.6387 37.6788C19.2332 31.2941 15.4386 25.3303 15.2766 25.0783L15.2764 25.0781C13.0862 21.6926 14.0064 17.9654 16.3494 15.8404C17.521 14.778 19.0471 14.1173 20.7175 14.1C22.3871 14.0827 24.2085 14.7081 25.9709 16.2308L25.9706 16.231L25.9777 16.2361C27.3014 17.1929 28.8382 17.8128 30.4553 18.0423C30.608 18.0656 30.7638 18.0275 30.8884 17.9362C31.0131 17.8447 31.0964 17.7075 31.12 17.5546C31.1436 17.4017 31.1054 17.2457 31.014 17.121C30.9226 16.9962 30.7853 16.9129 30.6325 16.8893ZM41.698 26.9759H37.6887C37.534 26.9759 37.3856 27.0373 37.2763 27.1467C37.1669 27.2561 37.1054 27.4044 37.1054 27.5591V31.5658H33.5808V27.5591C33.5808 27.4044 33.5193 27.2561 33.4099 27.1467C33.3006 27.0373 33.1522 26.9759 32.9975 26.9759H28.9895V23.4496H32.9975C33.1522 23.4496 33.3006 23.3882 33.4099 23.2788C33.5193 23.1694 33.5808 23.0211 33.5808 22.8664V18.8597H37.1054V22.8664C37.1054 23.0211 37.1669 23.1694 37.2763 23.2788C37.3856 23.3882 37.534 23.4496 37.6887 23.4496H41.698V26.9759ZM50.9 28C50.9 40.6473 40.6473 50.9 28 50.9C15.3527 50.9 5.1 40.6473 5.1 28C5.1 15.3527 15.3527 5.1 28 5.1C40.6473 5.1 50.9 15.3527 50.9 28ZM28 52.1C41.3101 52.1 52.1 41.3101 52.1 28C52.1 14.6899 41.3101 3.9 28 3.9C14.6899 3.9 3.9 14.6899 3.9 28C3.9 41.3101 14.6899 52.1 28 52.1Z"
                      fill="black"
                      stroke="black"
                      stroke-width="0.2"
                    />
                  </svg>
                </div>
                <div class="s2-data2">
                  <h3>100+</h3>
                  <p>Orthodontists</p>
                </div>
              </div>
            </div>
          </section> */}
            
         
         
         
         <section className="lp2-sec13">
  <div className="home-appointment comparison-table">
    <h2>The Whistle <span style={{color:"#975EDB"}}>Difference</span></h2>
    <p className="comparison-table-subtitle">The aligner company with 600+ locations and 1300+ doctors</p>
    <div className="table-wrap">
      <table>
        <thead>
          <tr>
            <th>Features</th>
            {/* <th className="column2">
              <img
                src="/landingimg/whistle-logo.png"
                alt="brand logo"
                width={"100px"}
              />
            </th> */}
             <th>Whislte Clear Aligners</th>
            <th>Other Aligners</th>
            <th>Traditional Braces</th>
          </tr>
        </thead>
        <tbody>
          {data.map((item, index) => (
            <tr key={index}>
              <td>{item.feature}</td>

              {/* Whistle */}
              <td className="column2">
                {item.whistle ? (
                  <span className="check">{<svg
                                xmlns="http://www.w3.org/2000/svg"
                                width="22"
                                height="22"
                                viewBox="0 0 22 22"
                                fill="none"
                              >
                                <path
                                  d="M10.7953 20.6004C16.0972 20.6004 20.3953 16.3023 20.3953 11.0004C20.3953 5.69846 16.0972 1.40039 10.7953 1.40039C5.49338 1.40039 1.19531 5.69846 1.19531 11.0004C1.19531 16.3023 5.49338 20.6004 10.7953 20.6004Z"
                                  fill="#00A76E"
                                  stroke="#00A76E"
                                  stroke-width="1.6"
                                />
                                <path
                                  d="M6.96094 11.9601L9.36094 14.3601L14.6409 9.08008"
                                  stroke="white"
                                  stroke-width="1.6"
                                  stroke-linecap="round"
                                  stroke-linejoin="round"
                                />
                              </svg>}</span>
                ) : (
                  <span className="cross">{ <svg
                                xmlns="http://www.w3.org/2000/svg"
                                width="20"
                                height="20"
                                viewBox="0 0 20 20"
                                fill="none"
                              >
                                <path
                                  d="M9.79532 0.400391C7.89662 0.400391 6.04055 0.963421 4.46184 2.01828C2.88313 3.07314 1.65267 4.57246 0.926073 6.32663C0.199472 8.0808 0.00936004 10.011 0.379778 11.8733C0.750196 13.7355 1.66451 15.446 3.00709 16.7886C4.34968 18.1312 6.06023 19.0455 7.92245 19.4159C9.78467 19.7863 11.7149 19.5962 13.4691 18.8696C15.2232 18.143 16.7226 16.9126 17.7774 15.3339C18.8323 13.7551 19.3953 11.8991 19.3953 10.0004C19.3905 7.4558 18.3775 5.01681 16.5782 3.2175C14.7789 1.4182 12.3399 0.405224 9.79532 0.400391ZM12.9496 11.8747C13.0817 12.0507 13.1458 12.2685 13.1302 12.4881C13.1146 12.7076 13.0203 12.9141 12.8647 13.0697C12.709 13.2254 12.5025 13.3196 12.283 13.3352C12.0635 13.3508 11.8457 13.2867 11.6696 13.1547L9.79532 11.2781L7.92103 13.1547C7.74496 13.2867 7.52717 13.3508 7.30765 13.3352C7.08812 13.3196 6.88158 13.2254 6.72596 13.0697C6.57034 12.9141 6.47608 12.7076 6.46047 12.4881C6.44487 12.2685 6.50898 12.0507 6.64103 11.8747L8.5176 10.0004L6.64103 8.1261C6.50898 7.95004 6.44487 7.73225 6.46047 7.51272C6.47608 7.29319 6.57034 7.08666 6.72596 6.93103C6.88158 6.77541 7.08812 6.68115 7.30765 6.66555C7.52717 6.64995 7.74496 6.71405 7.92103 6.8461L9.79532 8.72267L11.6696 6.8461C11.8457 6.71405 12.0635 6.64995 12.283 6.66555C12.5025 6.68115 12.709 6.77541 12.8647 6.93103C13.0203 7.08666 13.1146 7.29319 13.1302 7.51272C13.1458 7.73225 13.0817 7.95004 12.9496 8.1261L11.073 10.0004L12.9496 11.8747Z"
                                  fill="#DA1E28"
                                />
                              </svg>}</span>
                )}
              </td>

              {/* Other Aligners */}
              <td>
                {item.otherAligners ? (
                  <span className="check">{<svg
                                xmlns="http://www.w3.org/2000/svg"
                                width="22"
                                height="22"
                                viewBox="0 0 22 22"
                                fill="none"
                              >
                                <path
                                  d="M10.7953 20.6004C16.0972 20.6004 20.3953 16.3023 20.3953 11.0004C20.3953 5.69846 16.0972 1.40039 10.7953 1.40039C5.49338 1.40039 1.19531 5.69846 1.19531 11.0004C1.19531 16.3023 5.49338 20.6004 10.7953 20.6004Z"
                                  fill="#00A76E"
                                  stroke="#00A76E"
                                  stroke-width="1.6"
                                />
                                <path
                                  d="M6.96094 11.9601L9.36094 14.3601L14.6409 9.08008"
                                  stroke="white"
                                  stroke-width="1.6"
                                  stroke-linecap="round"
                                  stroke-linejoin="round"
                                />
                              </svg>}</span>
                ) : (
                  <span className="cross">{ <svg
                                xmlns="http://www.w3.org/2000/svg"
                                width="20"
                                height="20"
                                viewBox="0 0 20 20"
                                fill="none"
                              >
                                <path
                                  d="M9.79532 0.400391C7.89662 0.400391 6.04055 0.963421 4.46184 2.01828C2.88313 3.07314 1.65267 4.57246 0.926073 6.32663C0.199472 8.0808 0.00936004 10.011 0.379778 11.8733C0.750196 13.7355 1.66451 15.446 3.00709 16.7886C4.34968 18.1312 6.06023 19.0455 7.92245 19.4159C9.78467 19.7863 11.7149 19.5962 13.4691 18.8696C15.2232 18.143 16.7226 16.9126 17.7774 15.3339C18.8323 13.7551 19.3953 11.8991 19.3953 10.0004C19.3905 7.4558 18.3775 5.01681 16.5782 3.2175C14.7789 1.4182 12.3399 0.405224 9.79532 0.400391ZM12.9496 11.8747C13.0817 12.0507 13.1458 12.2685 13.1302 12.4881C13.1146 12.7076 13.0203 12.9141 12.8647 13.0697C12.709 13.2254 12.5025 13.3196 12.283 13.3352C12.0635 13.3508 11.8457 13.2867 11.6696 13.1547L9.79532 11.2781L7.92103 13.1547C7.74496 13.2867 7.52717 13.3508 7.30765 13.3352C7.08812 13.3196 6.88158 13.2254 6.72596 13.0697C6.57034 12.9141 6.47608 12.7076 6.46047 12.4881C6.44487 12.2685 6.50898 12.0507 6.64103 11.8747L8.5176 10.0004L6.64103 8.1261C6.50898 7.95004 6.44487 7.73225 6.46047 7.51272C6.47608 7.29319 6.57034 7.08666 6.72596 6.93103C6.88158 6.77541 7.08812 6.68115 7.30765 6.66555C7.52717 6.64995 7.74496 6.71405 7.92103 6.8461L9.79532 8.72267L11.6696 6.8461C11.8457 6.71405 12.0635 6.64995 12.283 6.66555C12.5025 6.68115 12.709 6.77541 12.8647 6.93103C13.0203 7.08666 13.1146 7.29319 13.1302 7.51272C13.1458 7.73225 13.0817 7.95004 12.9496 8.1261L11.073 10.0004L12.9496 11.8747Z"
                                  fill="#DA1E28"
                                />
                              </svg>}</span>
                )}
              </td>

              {/* BRACES */}
              <td>
                {item.braces ? (
                  <span className="check">{<svg
                                xmlns="http://www.w3.org/2000/svg"
                                width="22"
                                height="22"
                                viewBox="0 0 22 22"
                                fill="none"
                              >
                                <path
                                  d="M10.7953 20.6004C16.0972 20.6004 20.3953 16.3023 20.3953 11.0004C20.3953 5.69846 16.0972 1.40039 10.7953 1.40039C5.49338 1.40039 1.19531 5.69846 1.19531 11.0004C1.19531 16.3023 5.49338 20.6004 10.7953 20.6004Z"
                                  fill="#00A76E"
                                  stroke="#00A76E"
                                  stroke-width="1.6"
                                />
                                <path
                                  d="M6.96094 11.9601L9.36094 14.3601L14.6409 9.08008"
                                  stroke="white"
                                  stroke-width="1.6"
                                  stroke-linecap="round"
                                  stroke-linejoin="round"
                                />
                              </svg>}</span>
                ) : (
                  <span className="cross">{ <svg
                                xmlns="http://www.w3.org/2000/svg"
                                width="20"
                                height="20"
                                viewBox="0 0 20 20"
                                fill="none"
                              >
                                <path
                                  d="M9.79532 0.400391C7.89662 0.400391 6.04055 0.963421 4.46184 2.01828C2.88313 3.07314 1.65267 4.57246 0.926073 6.32663C0.199472 8.0808 0.00936004 10.011 0.379778 11.8733C0.750196 13.7355 1.66451 15.446 3.00709 16.7886C4.34968 18.1312 6.06023 19.0455 7.92245 19.4159C9.78467 19.7863 11.7149 19.5962 13.4691 18.8696C15.2232 18.143 16.7226 16.9126 17.7774 15.3339C18.8323 13.7551 19.3953 11.8991 19.3953 10.0004C19.3905 7.4558 18.3775 5.01681 16.5782 3.2175C14.7789 1.4182 12.3399 0.405224 9.79532 0.400391ZM12.9496 11.8747C13.0817 12.0507 13.1458 12.2685 13.1302 12.4881C13.1146 12.7076 13.0203 12.9141 12.8647 13.0697C12.709 13.2254 12.5025 13.3196 12.283 13.3352C12.0635 13.3508 11.8457 13.2867 11.6696 13.1547L9.79532 11.2781L7.92103 13.1547C7.74496 13.2867 7.52717 13.3508 7.30765 13.3352C7.08812 13.3196 6.88158 13.2254 6.72596 13.0697C6.57034 12.9141 6.47608 12.7076 6.46047 12.4881C6.44487 12.2685 6.50898 12.0507 6.64103 11.8747L8.5176 10.0004L6.64103 8.1261C6.50898 7.95004 6.44487 7.73225 6.46047 7.51272C6.47608 7.29319 6.57034 7.08666 6.72596 6.93103C6.88158 6.77541 7.08812 6.68115 7.30765 6.66555C7.52717 6.64995 7.74496 6.71405 7.92103 6.8461L9.79532 8.72267L11.6696 6.8461C11.8457 6.71405 12.0635 6.64995 12.283 6.66555C12.5025 6.68115 12.709 6.77541 12.8647 6.93103C13.0203 7.08666 13.1146 7.29319 13.1302 7.51272C13.1458 7.73225 13.0817 7.95004 12.9496 8.1261L11.073 10.0004L12.9496 11.8747Z"
                                  fill="#DA1E28"
                                />
                              </svg>}</span>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </div>
</section>

         
          
          <div className="home-appointment pgProduct">
          <section id="sec8" className="section sec6">
             <h2>Happy Smilers!</h2>
          
              <div className="container">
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
            </section>
            </div>
        
       
        
        
          <Faq faqCategoryId={ 2 } sectionId="lp2-faq" />
        </>
      ) }
      {/* <a href="tel:1234567890" class="home-appointment help-call-btn">
        <span>Need more help ? Call us</span>
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
        <path d="M18.6893 13.2017C17.0573 15.2177 14.6334 17.4257 13.7214 18.1697C11.8494 19.6577 10.2174 20.6177 8.58542 21.2177C7.91343 21.4577 7.19343 21.6737 6.47344 21.6737C5.89745 21.6737 5.34546 21.5537 4.79346 21.2177C4.14547 20.8097 3.66547 20.4257 3.23348 19.9697L3.18548 19.8977C2.89748 19.6097 2.56149 19.2257 2.41749 18.7697C2.22549 18.1457 2.44149 17.4497 2.68148 17.0177C3.32948 15.9137 4.57746 15.0737 4.96146 14.8577C5.60945 14.4497 6.49744 14.0657 7.43343 14.5457C7.81743 14.7377 8.10542 15.0017 8.39342 15.2657C8.46542 15.3377 8.56142 15.4097 8.63342 15.4817C8.68142 15.5297 8.70542 15.5537 8.75342 15.5777C8.94542 15.7457 9.04141 15.8177 9.18541 15.8417C9.37741 15.8657 9.56941 15.8417 9.78541 15.7697C10.3614 15.5537 10.8414 15.1217 11.3694 14.6417C12.6654 13.4177 13.9614 12.1457 15.1853 10.8257C15.6893 10.2977 16.0973 9.81766 16.3133 9.24166C16.3853 9.02566 16.4093 8.80966 16.3853 8.64166C16.3613 8.49766 16.2893 8.40166 16.1213 8.20966C16.0973 8.16166 16.0493 8.13766 16.0253 8.08966C15.9533 8.01766 15.8813 7.92166 15.8093 7.84966C15.5453 7.56166 15.2813 7.27366 15.0893 6.88966C14.6094 5.95365 14.9933 5.06565 15.4013 4.41765C15.6173 4.03365 16.4573 2.78565 17.5613 2.13765C17.9933 1.89765 18.6893 1.68165 19.3133 1.87365C19.7693 2.01765 20.1293 2.37765 20.4413 2.64165L20.5133 2.71365C20.9453 3.12165 21.3533 3.62565 21.7613 4.27365C22.5053 5.49765 22.1693 6.88966 21.7373 8.06566C21.1373 9.74566 20.1293 11.4257 18.6893 13.2017Z" fill="#8F62D4"/>
        <path d="M4.15112 9.55162C4.25528 7.98922 4.91839 6.52258 6.01854 5.4205C7.11677 4.31986 8.58171 3.6553 10.1439 3.55018C10.4611 3.52858 10.7011 3.25402 10.68 2.9365C10.6584 2.61922 10.3865 2.37874 10.0663 2.40082C8.22507 2.52466 6.49781 3.30826 5.20303 4.60666C3.9056 5.90554 3.12369 7.63426 3.00129 9.47506C2.98017 9.79234 3.22065 10.0667 3.53793 10.0878C3.55112 10.0887 3.5636 10.0892 3.57632 10.0892C3.87776 10.0892 4.13096 9.8557 4.15112 9.55162Z" fill="#8F62D4"/>
        <path d="M10.8721 5.73907C10.8505 5.42227 10.581 5.18275 10.2584 5.20339C9.09777 5.28163 8.00842 5.77579 7.19195 6.59419C6.375 7.41115 5.88276 8.50051 5.805 9.66115C5.78388 9.97843 6.02388 10.2532 6.34116 10.2743C6.35436 10.2753 6.36732 10.2758 6.38004 10.2758C6.68099 10.2758 6.93419 10.0423 6.95435 9.73819C7.01339 8.85595 7.38707 8.02867 8.00674 7.40851C8.62689 6.78739 9.45416 6.41251 10.3364 6.35299C10.6537 6.33163 10.8932 6.05683 10.8721 5.73907Z" fill="#8F62D4"/>
        <path d="M8.86919 10.443C8.88239 10.4439 8.89487 10.4444 8.90711 10.4444C9.20855 10.4444 9.46175 10.2104 9.48142 9.90585C9.49414 9.71361 9.5587 9.43424 9.79606 9.19664C10.0341 8.95856 10.3149 8.89233 10.5086 8.87937C10.8259 8.85681 11.0649 8.58177 11.0431 8.26424C11.0212 7.94672 10.7496 7.70912 10.4285 7.72976C9.87766 7.76816 9.36383 7.99977 8.98103 8.38233C8.59848 8.76633 8.36784 9.28041 8.33232 9.83073C8.31144 10.148 8.55192 10.4223 8.86919 10.443Z" fill="#8F62D4"/>
        </svg>
      </a> */}

      <section className="lp2-sec12">
        <div className="lp2-contact-wrap inline-space-lp2">
          <div className="home-appointment contact-content">
            <h2>How to prepare for teeth scan</h2>
            <ul>
              <li>Make sure there is a table and chair available for the doctor to conduct a consultation using the 3D Scanner.</li>
              <li>For best results, please brush your teeth and rinse before the doctor’s visit for an accurate scan.</li>
            </ul>
            
          </div>
        </div>
      </section>
      
    <section className="home-appointment sticky-footer">
  <div className="footer-offer-wrap">
    <div className="offer-text">
      <h5><strong>3D Teeth Scan</strong></h5>
      <div className="price">
        <span className="strikethrough">₹1500</span>
        <span className="free">₹ FREE</span>
      </div>
    </div>
     <button onClick={() => setShowModal(true)} className="book-btn">
      Book at Home Consultation
    </button>
  </div>
</section>
 {showModal && (
        <div className="home-appointment-modal">
        <ModalComponent onClose={() => setShowModal(false)}>
          <BookingHomeAppointment
            headingText={headingText}
            consentText={consentText}
            headingSubText={headingSubText}
          />
        </ModalComponent>
        </div>
      )}

    </>
  );
};

export default LandingPagenew;
