import Header from "../layouts/Header.js";
import Footer from "../layouts/Footer.js";
import PageNotFound from "../PageNotFound.js";

import Loading from "../Loading.js";
import axios from "axios";

import React, { useEffect, useState, useRef, useMemo } from "react";
import { Link, useParams, useNavigate } from "react-router-dom";

import { Swiper, SwiperSlide } from "swiper/react";

import StarRatings from "react-star-ratings";
import { OverlayLoader } from "../OverlayLoader.js";

// Import Swiper styles
import "swiper/css";
import "swiper/css/effect-fade";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "swiper/css/autoplay";
// import required modules

import Faq from "../Faq.js"; // Import the Popup component
import MetaTags from "../MetaTags.js";
import DynamicWebPageSchema from "../Schema/DynamicWebpageSchema.js";


const ClearAligners = () => {
  const slug  = "crowns"; // Access the id parameter from the URL
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [loadings, setLoadings] = useState(false);

  const [bookingPopupVisible, setBookingPopupVisible] = useState(false);
  const [detailsPopupVisible, setDetailsPopupVisible] = useState(false);
  const [activeTab, setActiveTab] = useState("1");
  const [productsData, setProductsData] = useState([]);
  const [productSectionData, setProductSectionData] = useState([]);
  const [productTreatmentData, setProductTreatmentData] = useState([]);
  const [productCategoryData, setProductCategoryData] = useState([]);
  const [thirdGallery, setThirdGallery] = useState([]);
  const [firstGallery, setFirstGallery] = useState([]);

  const [galleryData, setGalleryData] = useState([]);
  const [productReviewData, setProductReviewData] = useState([]);

  const [videoUrl, setVideoUrl] = useState(null);
  const [popupVisible, setPopupVisible] = useState(false);
  const videoRef = useRef(null);

  const [selectedProduct, setSelectedProduct] = useState(null);

  // const [activeAccordion, setActiveAccordion] = useState({});
  const [sucessMessage, setSucessMessage] = useState(null);

  const containerRefs = useRef({});
  const [cityList, setCityList] = useState([]);
  const [errors, setErrors] = useState({});
  const [agreeChecked, setAgreeChecked] = useState(false); // State for checkbox

  const errorRef = useRef(null); // Create a ref for the input with an error
  const topNavRef = useRef(null);
  const id = 1;
  const [activesTab, setActivesTab] = useState(false);
  const [beforeAfterData, setBeforeAfterData] = useState([]);

  const [isSubmit, setIsSubmit] = useState(false);
  const [otpMessage, setOtpMessage] = useState(null);
  const [timer, setTimer] = useState(120);
  const [timerActive, setTimerActive] = useState(true);
  const [enteredOtp, setEnteredOtp] = useState("");
  const [otp, setOtp] = useState("");
  const [verified, setVerified] = useState(false);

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
    const intervalId = setInterval(() => {
      setTimer((prevTimer) => {
        if (prevTimer === 0) {
          clearInterval(intervalId);
          setTimerActive(false);
          return 0;
        } else {
          return prevTimer - 1;
        }
      });
    }, 1000);

    return () => clearInterval(intervalId);
  }, [isSubmit, timerActive]);

  useEffect(() => {
    getGalleryData();
  }, [slug]);

  useEffect(() => {
    fetchData();
  }, [slug]);

  let pid = slug === "aligners" ? 2 : 1;

  let image_id = slug === "aligners" ? 158 : 159;

  const getGalleryData = async () => {
    const galleryResponse = await axios.get(
      `${process.env.REACT_APP_API_URL}gallery`
    );

    const thirdGallery = galleryResponse.data.data.filter(
      (item) => item.gallery_category_id === 32
    );
    const bannerGallery = galleryResponse?.data?.data.filter(
      (item) => item.id === image_id
    );
    setFirstGallery(bannerGallery[0]);
    setThirdGallery(thirdGallery);
    setGalleryData(galleryResponse.data.data);
  };

  const fetchData = async () => {
    try {
      setLoading(true);
      const [
        productListingResponse,
        productSectionResponse,
        productTreatmentResponse,
        productCategoryResponse,
        productReviewResponse,
        beforeAfterDataResponse,
      ] = await Promise.all([
        axios.get(
          `${process.env.REACT_APP_API_URL}productsListingByCatgeory/${slug}`
        ),
        axios.get(
          `${process.env.REACT_APP_API_URL}productSectionByCatgeory/${slug}`
        ),
        axios.get(
          `${process.env.REACT_APP_API_URL}productTreatmentsByCatgeory/${slug}`
        ),
        axios.get(`${process.env.REACT_APP_API_URL}categoryDataBySlug/${slug}`),
        axios.get(
          `${process.env.REACT_APP_API_URL}productReviewByCatgeory/${pid}`
        ),
        axios.get(
          `${process.env.REACT_APP_API_URL}GetBeforeAfterGalleryData/2`
        ),
      ]);
      setProductsData(productListingResponse.data.data);
      setProductSectionData(productSectionResponse.data.data);
      setProductTreatmentData(productTreatmentResponse.data.data);
      setProductCategoryData(productCategoryResponse.data.data[0]);
      setProductReviewData(productReviewResponse.data.data);
      setBeforeAfterData(beforeAfterDataResponse.data.data);
      

    } catch (error) {
      console.error("Error fetching data:", error);
    } finally {
      setLoading(false);
    }
  };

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
  // Section tab end here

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

  // Function to handle opening the video popup
  const openPopupVideo = (url) => {
    setVideoUrl(url);
    setPopupVisible(true);
  };

  useEffect(() => {
    const handleCanPlayThrough = () => {
      if (videoRef.current && popupVisible) {
        videoRef.current
          .play()
          .then(() => {
            // Video started playing successfully
            console.log("Video started playing");
          })
          .catch((error) => {
            // Video playback failed
            console.error("Video playback failed: ", error.message);
          });
      }
    };

    videoRef.current?.addEventListener("canplaythrough", handleCanPlayThrough);
    return () => {
      // Cleanup event listener
      videoRef.current?.removeEventListener(
        "canplaythrough",
        handleCanPlayThrough
      );
    };
  }, [popupVisible, videoUrl]);

  const closePopupVideo = () => {
    if (videoRef.current) {
      videoRef.current.pause();
    }
    setPopupVisible(false);
  };

  function formatPrice(price) {
    // Convert to number if it's a string
    const numericPrice = typeof price === "string" ? parseFloat(price) : price;
    // Format using toLocaleString
    const formattedPrice = numericPrice.toLocaleString("en-IN", {
      style: "currency",
      currency: "INR",
    });
    // Remove decimal part
    const integerPart = formattedPrice.split(".")[0];
    return integerPart;
  }

  // Scan booking from data start

  const [formData, setFormData] = useState({
    name: "",
    phoneNumber: "",
    city: "",
    otp: "",
    isConsent: false,
  });

  const handleInputChange = (event) => {
    let { name, value, checked } = event.target;

    if (name === "phoneNumber") {
      value = value.replace(/[^0-9]/g, "");
    }
    if (name === "otp") {
      value = value.replace(/[^0-9]/g, "");
    }
    if (name === "name" && !/^[a-zA-Z\s]*$/.test(value)) {
      setErrors((prevErrors) => ({
        ...prevErrors,
        [name]: "Name is required",
      }));
      return;
    }

    setFormData({
      ...formData,
      [name]: name === "isConsent" ? checked : value,
    });

    setErrors((prevErrors) => ({
      ...prevErrors,
      [name]: "",
    }));

    if (!value.trim().length && name === "name") {
      setErrors((prevErrors) => ({
        ...prevErrors,
        [name]: "Name is required",
      }));
    }

    if (name === "otp") {
      setEnteredOtp(value);
    }

    if (name === "phoneNumber") {
      if (value.length > 0) {
        if (!/^\d{10}$/.test(value)) {
          setErrors((prevErrors) => ({
            ...prevErrors,
            [name]: "Phone number must be 10 digits ",
          }));
        } else if (!/^[6-9][0-9]{9}$/.test(value)) {
          setErrors((prevErrors) => ({
            ...prevErrors,
            [name]: "Invalid phone number",
          }));
        }
      } else {
        setErrors((prevErrors) => ({
          ...prevErrors,
          [name]: "Phone number is required",
        }));
      }
    } else if (name === "isConsent") {
      if (!checked) {
        setErrors((prevErrors) => ({
          ...prevErrors,
          [name]: "You must agree to the terms",
        }));
      } else {
        setAgreeChecked(true);
        setErrors((prevErrors) => ({
          ...prevErrors,
          [name]: "",
        }));
      }
    }
    if (name === "otp" && !value.trim().length) {
      setErrors((prevErrors) => ({
        ...prevErrors,
        [name]: "Otp is required",
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    if (!formData.name.trim()) {
      newErrors.name = "Name is required";
    }
    if (!formData.phoneNumber.trim()) {
      newErrors.phoneNumber = "Phone number is required";
    } else if (!/^\d{10}$/.test(formData.phoneNumber)) {
      newErrors.phoneNumber = "Phone number must be 10 digits";
    } else if (!/^[6-9][0-9]{9}$/.test(formData.phoneNumber)) {
      newErrors.phoneNumber = "Invalid phone number";
    }

    if (!formData.city || !formData.city.trim()) {
      newErrors.city = "City is required";
    }

    if (!formData.isConsent) {
      newErrors.isConsent = "You must agree to the terms";
    }
    // Add more validation rules for other fields if needed

    return newErrors;
  };

  const handleBookingForm = async (event) => {
    try {
      event.preventDefault();
      const newErrors = validateForm();
      if (Object.keys(newErrors).length > 0) {
        setErrors(newErrors);
        if (errorRef.current) {
          errorRef.current.scrollIntoView({
            behavior: "smooth",
            block: "center",
          });
        }
        return;
      } else {
        setLoadings(true);
        setErrors(newErrors);
      }

      const otpResponse = await axios({
        method: "post",
        url: `${process.env.REACT_APP_API_URL}sendOtpRequest`,
        headers: {
          "Content-Type": "application/json",
        },
        data: {
          name: formData.name,
          mobile: formData.phoneNumber,
        },
      });

      if (otpResponse.status === 201) {
        setSucessMessage("OTP request sent successfully");
        const receivedOtp = otpResponse?.data?.data?.otp;
        setOtp(receivedOtp);

        setTimeout(() => {
          setLoadings(false);
          setIsSubmit(true);
          setTimer(120);
          setSucessMessage(null);
        }, 1000);
      } else {
        setSucessMessage("OTP  sent request failed");
        setIsSubmit(true);
        setLoadings(false);
        setTimeout(() => {
          setSucessMessage(null);
        }, 500);
        console.error("Failed to submit form: ", otpResponse.status);
      }
    } catch (error) {
      setSucessMessage("OTP  sent request failed");
      setIsSubmit(true);
      setLoadings(false);

      setTimeout(() => {
        setSucessMessage(null);
      }, 500);
      console.error("Error submitting form: ", error);
    }
  };

  const handleCheckboxChange = (event) => {
    setAgreeChecked(event.target.checked);
  };

  const handleVerifyOtp = async (event) => {
    event.preventDefault();
    if (!timerActive) {
      return;
    }
    const enteredOtp = formData.otp;

    if (!formData.name.trim()) {
      setErrors((prevErrors) => ({
        ...prevErrors,
        name: "Name is required",
      }));
      return;
    }

    if (!formData.phoneNumber.trim()) {
      setErrors((prevErrors) => ({
        ...prevErrors,
        phoneNumber: "Phone number is required",
      }));
      return;
    }
    if (formData.phoneNumber.length > 0) {
      if (!/^\d{10}$/.test(formData.phoneNumber)) {
        setErrors((prevErrors) => ({
          ...prevErrors,
          phoneNumber: "Phone number must be 10 digits",
        }));
        return;
      } else if (!/^[6-9][0-9]{9}$/.test(formData.phoneNumber)) {
        setErrors((prevErrors) => ({
          ...prevErrors,
          phoneNumber: "Invalid phone number",
        }));
        return;
      }
    }

    if (!formData.city.trim()) {
      setErrors((prevErrors) => ({
        ...prevErrors,
        city: "City is required",
      }));
      return;
    }

    if (!enteredOtp.trim()) {
      setErrors((prevErrors) => ({
        ...prevErrors,
        otp: "OTP is required",
      }));
      return;
    } else {
      setLoadings(true);
    }
    const enteredOtpNumber = parseInt(enteredOtp);
    const otpNumber = parseInt(otp);

    // Extract parameters from URL
    const urlParams = new URLSearchParams(window.location.search);
    const utmSource = urlParams.get("utm_source");
    const utmMedium = urlParams.get("utm_medium");
    const utmCampaign = urlParams.get("utm_campaign");
    const gclid = urlParams.get("gclid");

    if (enteredOtpNumber === otpNumber) {
      setOtpMessage("OTP Verified");
      setVerified(true);

      try {
        const bookingResult = await axios({
          method: "post",
          url: `${process.env.REACT_APP_API_URL}addProductBooking`,
          headers: {
            "Content-Type": "application/json",
          },
          data: {
            name: formData.name,
            mobile: formData.phoneNumber,
            city: formData.city,
            product_id: selectedProduct.id,
            dnd_override_status: agreeChecked,
            utm_source: utmSource,
            utm_medium: utmMedium,
            utm_campaign: utmCampaign,
            gclid: gclid,
            form_type: "scan",
          },
        });

        if (bookingResult.status === 201) {
          setSucessMessage("Booking Data has been successfully added");

          setTimeout(() => {
            navigate("/thank-you");
            setSucessMessage(null);
            closeBookingPopup();
          }, 1000);
          setFormData({
            name: "",
            phoneNumber: "",
            otp: "",
          });
          setLoadings(false);
        } else {
          console.error("Failed to submit form: ", bookingResult.status);
          setSucessMessage("Booking Data has been successfully added");
          setTimeout(() => {
            navigate("/thank-you");
            setSucessMessage(null);
            closeBookingPopup();
          }, 1000);
          setLoadings(false);
        }

        // setSucessMessage("OTP Verified")

        setTimer(0);

        setTimeout(() => {
          setTimerActive(false);
          setLoadings(false);
          setSucessMessage(null);
          setOtpMessage(null);
          navigate("/thank-you");
        }, 1000);
      } catch {
        // console.error("Failed to submit form: ", bookingResult.status);
        setSucessMessage("Booking Data has been successfully added");
        setTimeout(() => {
          navigate("/thank-you");
          setSucessMessage(null);
          closeBookingPopup();
        }, 1000);
        setLoadings(false);
      }
    } else {
      setOtpMessage("OTP Verification Failed");
      // setSucessMessage("OTP Verification Failed");
      setTimeout(() => {
        setLoadings(false);
        // setSucessMessage(null);
        setOtpMessage(null);
      }, 3000);
    }
  };

  const minutes = Math.floor(timer / 60);
  const seconds = timer % 60;

  const handleResendClick = async (event) => {
    event.preventDefault();
    if (timerActive) {
      return;
    }
    setLoadings(true);
    try {
      const resendResult = await axios({
        method: "post",
        url: `${process.env.REACT_APP_API_URL}sendOtpRequest`,
        headers: {
          "Content-Type": "application/json",
        },
        data: {
          name: formData.name,
          mobile: formData.phoneNumber,
        },
      });

      if (resendResult.status === 201) {
        setOtp(resendResult.data?.data?.otp);
        setOtpMessage("OTP resend successfully");
        setTimer(120);
        setTimerActive(true);
        setLoadings(false);
        setTimeout(() => {
          setOtpMessage(null);
        }, 3000);
      } else {
        setOtpMessage("OTP resend request failed");
        console.error("Failed to resend OTP: ", resendResult.status);
        setLoadings(false);
        setTimeout(() => {
          setOtpMessage(null);
        }, 1500);
      }
    } catch (error) {
      setOtpMessage("OTP resend request failed");
      console.error("Error resending OTP: ", error);
      setLoadings(false);
      setTimeout(() => {
        setOtpMessage(null);
      }, 1500);
    }
  };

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

  let whyAligners_sec = slug === "aligners" ? 34 : 42;
  let howAligners_sec = slug === "aligners" ? 35 : 43;
  // const [activeClick,setActiveClick] = useState(false);

  const handleMenuToggle = () => {
    setActivesTab((prevActiveTab) => !prevActiveTab);
    // setActiveClick(true);
  };
  const [activeToggle, setActiveToggle] = useState(null);

  const handleToggle = (index) => {
    // console.log("THis is the faq section",index);
    setActiveToggle((prevActiveToggle) => 
      prevActiveToggle === index ? null : index
    );
  };

  const currentPageUrl = window.location.href;

  return (
    <>
      <MetaTags
        title={productCategoryData.meta_tag_title}
        description={productCategoryData.meta_tag_description}
        keywords={productCategoryData.meta_tag_keyword}
        url={currentPageUrl}
      />
      <Header />
      <DynamicWebPageSchema pageType="product" data={productCategoryData} />

      {loading ? (
        <Loading />
      ) : productsData.length === 0 ? (
        <PageNotFound />
      ) : (
        <>
          {popupVisible && (
            <div className="popup_video">
              <div className="dv">
                <div className="cl" onClick={closePopupVideo}>
                  <img src="images/btn_close.svg" alt="close-img" />
                </div>
                <video
                  ref={videoRef}
                  controls
                  style={{ height: "100%", width: "100%" }}
                >
                  <source src={videoUrl} type="video/mp4" />
                </video>
              </div>
            </div>
          )}
          {popupVisible}
          <div className="pgProduct">
            <section className="topbanner">
              {/* <div className="pc">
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
              </div> */}
                 <div className="pc">
  <img
    className="img-desktop"
    src="https://whistlecontent.s3.ap-south-1.amazonaws.com/s3gallery/1715675434_aligner_banner.jpg"
    alt="Product Crown Banner"
    title="Product Crown Banner"
  />
  <img
    className="img-mobile"
    src="https://whistlecontent.s3.ap-south-1.amazonaws.com/s3gallery/1715675435_mb_aligner_banner.jpg"
    alt="Product Crown Banner"
    title="Product Crown Banner"
  />
</div>

              {/* <div className="container">
                <h1>{productCategoryData?.productpage_heading}</h1>
              </div> */}
              <div class="container">
                <h1>Whistle Crowns, made to last</h1>
              </div>
            </section>

            <div id="topnavpos"></div>
            <section id="topNav" className="topnav" ref={topNavRef}>
              <div
                className={`mb_ttl ${activesTab ? "active" : ""}`}
                onClick={handleMenuToggle}
                id="mb_ttl"
              >
                {productSectionData.length > 0
                  ? productSectionData[0].name
                  : ""}
              </div>

              {/* <div className={`container ${activesTab ? "active" : ""}`}>
                {productSectionData.map((section, index) => {
                  const id = index + 1;
                  return (
                    <div
                      key={index}
                      className={`lk ${activeTab === id ? "active" : ""}`}
                      rel={id}
                      onClick={() => handleTabClick(id)}
                    >
                      {section.name}
                    </div>
                  );
                })}
              </div> */}
              <div class="container ">
                <div
                  class="lk active"
                  rel="1"
                  onClick={() => handleTabClick(1)}
                >
                  Teeth Problems
                </div>
                <div class="lk" rel="2" onClick={() => handleTabClick(2)}>
                  What are Dental Crowns?
                </div>
                <div class="lk" rel="3" onClick={() => handleTabClick(3)}>
                  Range &amp; Pricing
                </div>
                <div class="lk" rel="4" onClick={() => handleTabClick(4)}>
                  Why choose us
                </div>
                <div class="lk" rel="5" onClick={() => handleTabClick(5)}>
                  4-Step Crown Process
                </div>
                <div class="lk" rel="6" onClick={() => handleTabClick(6)}>
                  Happy-monials
                </div>
                <div class="lk" rel="7" onClick={() => handleTabClick(7)}>
                  Reviews
                </div>
                <div class="lk" rel="8" onClick={() => handleTabClick(8)}>
                  Before-After
                </div>
                <div class="lk" rel="9" onClick={() => handleTabClick(9)}>
                  The Whistle Difference
                </div>
                <div class="lk" rel="10" onClick={() => handleTabClick(10)}>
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
                  <Link>Products</Link>
                </div>
                {/* <div className="dv">{productCategoryData?.name} */}
                {/* </div> */}
                <div className="dv">Crowns</div>
              </div>
            </section>
            {/* <section className="section sec1 hp_sec3">
              <div className="container">
                <div className="title">
                  <h2
                    dangerouslySetInnerHTML={{
                      __html: productCategoryData?.treatment_head,
                    }}
                  />
                  <h3>{productCategoryData?.treatment_subhead}</h3>
                </div>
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
                      slidesPerView: 2,
                      spaceBetween: 20,
                    },
                    980: {
                      slidesPerView: 2,
                      spaceBetween: 40,
                    },
                  }}
                  className="mySwiper"
                >
                  {productTreatmentData.map((treatment, index) => {
                    return (
                      <SwiperSlide>
                        <div className="item">
                          <div className="pc">
                            <img
                              src={treatment?.image}
                              alt={treatment?.img_alt_text}
                              title={treatment?.title}
                            />
                          </div>
                          <div className="grad"></div>
                          <div className="tx">
                            <div className="t1">
                              {treatment.short_name_product}
                            </div>
                            <div
                              className="t2"
                              dangerouslySetInnerHTML={{
                                __html: treatment.short_product_desc,
                              }}
                            />
                            {treatment.linking_status === 1 ? (
                              <Link
                                className="lk"
                                to={`/treatment/${treatment.treatment_slug}`}
                              >
                                Read more
                              </Link>
                            ) : (
                              <></>
                            )}
                          </div>
                        </div>
                      </SwiperSlide>
                    );
                  })}
                </Swiper>
              </div>
            </section> */}
              <section className="section sec1 hp_sec3">
      <div className="container">
        <div className="title">
          <h2>
          Improve dental function <span>with Crowns</span>
            <br />
          </h2>
          <h3>The Role of Crowns: Enhancing Dental Health</h3>
        </div>
        <Swiper
          pagination={{
            clickable: true,
          }}
          loop={false}
          autoplay={{
            delay: 3000,
            disableOnInteraction: false,
          }}
          spaceBetween={40}
          breakpoints={{
            0: {
              slidesPerView: 1.2,
              spaceBetween: 16,
            },
            767: {
              slidesPerView: 2,
              spaceBetween: 20,
            },
            980: {
              slidesPerView: 2,
              spaceBetween: 40,
            },
          }}
          className="mySwiper"
        >
          <SwiperSlide>
            <div className="item">
              <div className="pc">
                <img
                  src="https://whistlecontent.s3.ap-south-1.amazonaws.com/s3gallery/1713196223_Missing-Tooth.jpg"
                  alt="Missing Tooth"
                />
              </div>
              <div className="grad"></div>
              <div className="tx">
                <div className="t1">Missing Tooth</div>
                <div className="t2">
                  Replace a missing tooth
                </div>
                
              </div>
            </div>
          </SwiperSlide>
          <SwiperSlide>
            <div className="item">
              <div className="pc">
                <img
                  src="https://whistlecontent.s3.ap-south-1.amazonaws.com/s3gallery/1713196337_Cracked-tooth.jpg"
                  alt="Cracked Tooth"
                />
              </div>
              <div className="grad"></div>
              <div className="tx">
                <div className="t1">Cracked Tooth</div>
                <div className="t2">
                  Protect and support a cracked tooth
                </div>
               
              </div>
            </div>
          </SwiperSlide>
          <SwiperSlide>
            <div className="item">
              <div className="pc">
                <img
                  src="https://whistlecontent.s3.ap-south-1.amazonaws.com/treatment/1715603512_deep-bite.jpg"
                  alt="Deep Bite"
                />
              </div>
              <div className="grad"></div>
              <div className="tx">
                <div className="t1">Deep Bite</div>
                <div className="t2">
                  Top teeth <br />
                  hide bottom ones
                </div>
                <a className="lk" href="/treatment/deep-bite">
                  Read more
                </a>
              </div>
            </div>
          </SwiperSlide>
          <SwiperSlide>
            <div className="item">
              <div className="pc">
                <img
                  src="https://whistlecontent.s3.ap-south-1.amazonaws.com/treatment/1715603532_open-bite.jpg"
                  alt="Open Bite"
                />
              </div>
              <div className="grad"></div>
              <div className="tx">
                <div className="t1">Open Bite</div>
                <div className="t2">
                  ‘Window’ in the Mouth - top <br />
                  and bottom teeth don't touch
                </div>
                <a className="lk" href="/treatment/open-bite">
                  Read more
                </a>
              </div>
            </div>
          </SwiperSlide>
          <SwiperSlide>
            <div className="item">
              <div className="pc">
                <img
                  src="https://whistlecontent.s3.ap-south-1.amazonaws.com/treatment/1715603579_cross-bite.jpg"
                  alt="Cross Bite"
                />
              </div>
              <div className="grad"></div>
              <div className="tx">
                <div className="t1">Cross Bite</div>
                <div className="t2">
                  Upper teeth sit inside or <br />
                  outside the lower teeth
                </div>
                <a className="lk" href="/treatment/cross-bite">
                  Read more
                </a>
              </div>
            </div>
          </SwiperSlide>
        </Swiper>
      </div>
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
            <div id="ALIGN">
              <div>
                <section id="sec2" className="section aligner-wrapper">
                  <div className="container">
                    <div className="row">
                      <div className="col-50">
                        <div className="pc">
                          <img
                            src="https://whistlecontent.s3.ap-south-1.amazonaws.com/s3gallery/1713434454_REVISED_%281%29.png"
                            alt="Crown"
                          />
                        </div>
                      </div>
                      <div className="col-50 mw-630">
                        <div className="title">
                          <h2>
                            What are <span>Dental Crowns?</span>
                          </h2>
                          <h3>The cap for dental restorations</h3>
                          <p>
                          Dental crowns are tooth-shaped caps that restore damaged teeth. Made from various materials, they can last 5-15 years with proper care.
                          </p>
                          <h4>Why choose Dental Crowns?</h4>
                          <ul>
                            <li>Restore tooth structure</li>
                            <li>Strengthen weakened teeth</li>
                            <li>Shorter treatment periods</li>
                            <li>Protect cracked teeth</li>
                            <li>Support dental bridges</li>
                          </ul>
                        </div>
                      </div>
                    </div>
                  </div>
                </section>
              </div>
              <div>
                <section className="section aligner-wrapper aligner-2-0">
                  <div className="container">
                    <div className="row">
                      <div className="col-50 mw-630">
                        <div className="title">
                          <h2>
                            Introducing <br />
                            <span>Whistle Crowns</span>
                          </h2>
                          <h3>
                          Whistle Crowns offer a cutting-edge dental crown&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
                          </h3>
                          <p>
                            <span className="first-token">
                            Crafted from Ceramill®, one of the world’s best zirconia, Whistle Crowns deliver a natural feel and function, restoring your smile with confidence.
                            </span>
                           
                          </p>
                          <ul>
                            <li>Milled from Amann Girrbach’s Ceramill®, one of world’s best zirconia</li>
                            <li>Available in 16 VITA shades (from A-D) to shade match every smile</li>
                            <li>Available in 7 & 15-year warranty variants</li>
                          </ul>
                        </div>
                      </div>
                      <div className="col-50">
                        <div className="pc">
                          <img
                            src="https://whistlecontent.s3.ap-south-1.amazonaws.com/s3gallery/1713434469_REVISED_%282%29.png"
                            alt="Whistle Crown"
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                </section>
              </div>
            </div>

            {/* <section id="sec3" className="section sec2">
              <div className="container">
                <div className="title">
                  <h2
                    dangerouslySetInnerHTML={{
                      __html: productCategoryData?.sec3_product_head,
                    }}
                  />
                  <h3
                    dangerouslySetInnerHTML={{
                      __html: productCategoryData?.sec3_product_subhead,
                    }}
                  />
                </div>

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
                      slidesPerView: 2,
                      spaceBetween: 20,
                    },
                    980: {
                      slidesPerView: 2,
                      spaceBetween: 20,
                    },
                  }}
                  className="mySwiper"
                >
                  {productsData.map((product, index) => {
                    return (
                      <SwiperSlide key={index}>
                        <div className="item">
                          <div className="t1">{product.name}</div>
                          <div className="t2">{product.description}</div>
                          {product?.product_category_id === 2 ? (
                            <React.Fragment>
                              <div className="t3">Treatment Duration</div>
                              <div className="t4">
                                {product.treatment_duration} (avg.)
                              </div>
                            </React.Fragment>
                          ) : (
                            <>
                              <div className="t4">
                                {product.treatment_duration}{" "}
                              </div>
                            </>
                          )}
                          <div className="clearfix"></div>
                          <div className="pr">
                            {product.old_price !== null ? (
                              <div className="t5">
                                Was {formatPrice(product.old_price)}
                              </div>
                            ) : (
                              <></>
                            )}

                            <div className="t6">
                              Now {formatPrice(product.current_price)}
                            </div>
                          </div>
                          <div
                            dangerouslySetInnerHTML={{
                              __html: product.plan_details,
                            }}
                          />
                          <div className="lks">
                            <div
                              className="btn_1"
                              onClick={() => openDetailsPopup(product)}
                            >
                              Learn More
                            </div>
                            <div
                              className="btn_1"
                              onClick={() => openBookingPopup(product)}
                            >
                              Book a Scan
                            </div>
                          </div>
                        </div>
                      </SwiperSlide>
                    );
                  })}
                </Swiper>
              </div>
            </section> */}
             <section id="sec3" className="section sec2">
      <div className="container">
        <div className="title">
          <h2>
          Designed to meet your <span>smile’s needs</span>
          </h2>
          <h3>Made to match with the rest of your smile</h3>
        </div>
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
                      slidesPerView: 2,
                      spaceBetween: 20,
                    },
                    980: {
                      slidesPerView: 2,
                      spaceBetween: 20,
                    },
                  }}
                  className="mySwiper"
                >
          {/* Whistle Go Slide */}
          <SwiperSlide>
            <div className="item">
              <div className="t1">Whistle Crown Ultimo</div>
              <div className="t4">7-year warranty</div>
              <div className="clearfix"></div>
              <div className="pr">
                <div className="t5">Was ₹9,990</div>
                <div className="t6">Now ₹7,990</div>
              </div>
              <div>
               
                <div className="li">Milled from Amann Girrbach’s Ceramill®</div>
                <div className="li">16 VITA shades to match your smile</div>
                <div className="li">7-year warranty</div>
                <div className="t7">
                  <br />
                </div>
              </div>
              <div className="lks">
                <div
                  className="btn_1"
                  onClick={() => openDetailsPopup(productsData[0])}
                >
                  Learn More
                </div>
                <div
                  className="btn_1"
                  onClick={() => openBookingPopup(productsData[0])}
                >
                  Book a Scan
                </div>
              </div>
            </div>
          </SwiperSlide>
          {/* Whistle Plus Slide */}
          <SwiperSlide>
            <div className="item">
              <div className="t1">Whistle Crown Ultimo+</div>
              <div className="t4">15-year warranty</div>
              <div className="clearfix"></div>
              <div className="pr">
                <div className="t5">Was ₹15,990</div>
                <div className="t6">Now ₹12,990</div>
              </div>
              <div>
               
              <div className="li">Milled from Amann Girrbach’s Ceramill®</div>
                <div className="li">16 VITA shades to match your smile</div>
                <div className="li">15-year warranty</div>
                <div className="t7">
                  <br />
                </div>
              </div>
              <div className="lks">
                <div
                  className="btn_1"
                  onClick={() => openDetailsPopup(productsData[1])}
                >
                  Learn More
                </div>
                <div
                  className="btn_1"
                  onClick={() => openBookingPopup(productsData[1])}
                >
                  Book a Scan
                </div>
              </div>
            </div>
          </SwiperSlide>
        </Swiper>
      </div>
    </section>

            {/* <section id="sec4" className="section sec3">
              <div className="container">
                <div className="title">
                  <h2
                    dangerouslySetInnerHTML={{
                      __html: productCategoryData?.sec4_why_head,
                    }}
                  />
                  <h3
                    dangerouslySetInnerHTML={{
                      __html: productCategoryData?.sec4_why_subhead,
                    }}
                  />
                </div>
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
                      slidesPerView: 2,
                      spaceBetween: 20,
                    },
                    980: {
                      slidesPerView: 2,
                      spaceBetween: 20,
                    },
                  }}
                  className="mySwiper"
                >
                  {galleryData
                    .filter(
                      (item) => item.gallery_category_id === whyAligners_sec
                    )
                    .map((gallery, index) => (
                      <SwiperSlide key={index}>
                        <div className="item">
                          <div className="bx">
                            <div className="t1">{gallery.title}</div>
                            <div className="clearfix"></div>
                            <div className="ct">
                              <div className="pc">
                                <img
                                  src={gallery.image_url}
                                  alt={gallery.img_alt_text}
                                  title={gallery.img_title}
                                />
                              </div>
                              <div className="t2">{gallery.description}</div>
                            </div>
                          </div>
                        </div>
                      </SwiperSlide>
                    ))}
                </Swiper>
              </div>
            </section> */}
           <section id="sec4" className="section sec3">
      <div className="container">
        <div className="title">
          <h2>
            Why choose <span>Whistle Crowns</span>
          </h2>
          <h3>Trusted by Experts, Recommended for You</h3>
        </div>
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
                      slidesPerView: 2,
                      spaceBetween: 20,
                    },
                    980: {
                      slidesPerView: 2,
                      spaceBetween: 20,
                    },
                  }}
                  className="mySwiper"
                >
          {/* Slide 1 */}
          <SwiperSlide>
            <div className="item">
              <div className="bx">
                <div className="t1">Strong</div>
                <div className="clearfix"></div>
                <div className="ct">
                  <div className="pc">
                    <img
                      src="https://whistlecontent.s3.ap-south-1.amazonaws.com/s3gallery/1713193640_strong.jpg"
                      alt="Strong"
                      title="Strong"
                    />
                  </div>
                  <div className="t2">
                  As strong as it can get for a crown, withstands even higher natural biting force.
                  </div>
                </div>
              </div>
            </div>
          </SwiperSlide>
          {/* Slide 2 */}
          <SwiperSlide>
            <div className="item">
              <div className="bx">
                <div className="t1">Natural look</div>
                <div className="clearfix"></div>
                <div className="ct">
                  <div className="pc">
                    <img
                      src="https://whistlecontent.s3.ap-south-1.amazonaws.com/s3gallery/1713193631_natural-look.jpg"
                      alt="Natural look"
                      title="Natural look"
                    />
                  </div>
                  <div className="t2">
                  Exceptional natural look that blends with the rest of your smile.
                  </div>
                </div>
              </div>
            </div>
          </SwiperSlide>
          {/* Add more slides as needed */}
        </Swiper>
      </div>
    </section>

            {/* <section id="sec5" className="section sec4">
              <div className="container clearfix">
                <div className="lt title lessmargin">
                  <h2
                    dangerouslySetInnerHTML={{
                      __html: productCategoryData?.sec5_how_head,
                    }}
                  />
                  <h3
                    dangerouslySetInnerHTML={{
                      __html: productCategoryData?.sec5_how_subhead,
                    }}
                  />
                  <div className="pc">
                    <img src="/images/pro_curve.png" alt="pro-curve-img" />
                  </div>
                </div>
                <div className="rt">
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
                      500: {
                        slidesPerView: 2.2,
                        spaceBetween: 16,
                      },
                      767: {
                        slidesPerView: 3.5,
                        spaceBetween: 20,
                      },
                      980: {
                        slidesPerView: 4,
                        spaceBetween: 40,
                      },
                    }}
                    className="mySwiper"
                  >
                    {galleryData
                      .filter(
                        (item) => item.gallery_category_id === howAligners_sec
                      )
                      .map((gallery, index) => (
                        <SwiperSlide key={index}>
                          <div className="item">
                            <div className="dv">
                              <div className="pc">
                                <img
                                  src={gallery.image_url}
                                  alt={gallery.img_alt_text}
                                  title={gallery.img_title}
                                />
                              </div>
                              <div className="tx">
                                <div className="t1">{gallery.title}</div>
                                <div className="t2">{gallery.description}</div>
                              </div>
                            </div>
                          </div>
                        </SwiperSlide>
                      ))}
                  </Swiper>
                  {/* </div> */}
            {/* 
                  <h2
                    class="highlight-text"
                    dangerouslySetInnerHTML={{
                      __html: productCategoryData?.sec5_how_subfooter,
                    }}
                  />
                </div>
              </div>
            </section> */}
            <section id="sec5" className="section sec4">
      <div className="container clearfix">
        <div className="lt title lessmargin">
          <h2>
            Four-Step <span>Crown Process</span>
          </h2>
          <h3>A closer look at perfecting your smile and bite</h3>
          <div className="pc">
            <img src="/images/pro_curve.png" alt="pro-curve-img" />
          </div>
        </div>
        <div className="rt">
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
                      500: {
                        slidesPerView: 2.2,
                        spaceBetween: 16,
                      },
                      767: {
                        slidesPerView: 3.5,
                        spaceBetween: 20,
                      },
                      980: {
                        slidesPerView: 4,
                        spaceBetween: 40,
                      },
                    }}
                    className="mySwiper"
                  >
            {/* Slide 1 */}
            <SwiperSlide>
              <div className="item">
                <div className="dv">
                  <div className="pc">
                    <img
                      src="https://whistlecontent.s3.ap-south-1.amazonaws.com/s3gallery/1713196025_initial-visit.jpg"
                      alt="STEP 1 - SCAN"
                      title="STEP 1 - SCAN"
                    />
                  </div>
                  <div className="tx">
                    <div className="t1">STEP 1 - SCAN</div>
                    <div className="t2">
                    Dentist prepares the tooth for a crown.
                    </div>
                  </div>
                </div>
              </div>
            </SwiperSlide>
            {/* Slide 2 */}
            <SwiperSlide>
              <div className="item">
                <div className="dv">
                  <div className="pc">
                    <img
                      src="https://whistlecontent.s3.ap-south-1.amazonaws.com/s3gallery/1713196044_3d.jpg"
                      alt="STEP 2 - SCAN"
                      title="STEP 2 - SCAN"
                    />
                  </div>
                  <div className="tx">
                    <div className="t1">STEP 2 - SCAN</div>
                    <div className="t2">
                    AI powered scanner takes the tooth scan.
                    </div>
                  </div>
                </div>
              </div>
            </SwiperSlide>
            {/* Slide 3 */}
            <SwiperSlide>
              <div className="item">
                <div className="dv">
                  <div className="pc">
                    <img
                      src="https://whistlecontent.s3.ap-south-1.amazonaws.com/s3gallery/1713196048_milling.jpg"
                      alt="STEP 3 - MILLING"
                      title="STEP 3 - MILLING"
                    />
                  </div>
                  <div className="tx">
                    <div className="t1">STEP 3 - MILLING</div>
                    <div className="t2">
                    Crown is made in our lab based on the scan.
                    </div>
                  </div>
                </div>
              </div>
            </SwiperSlide>
            {/* Slide 4 */}
            <SwiperSlide>
              <div className="item">
                <div className="dv">
                  <div className="pc">
                    <img
                      src="https://whistlecontent.s3.ap-south-1.amazonaws.com/s3gallery/1713196054_whistle-crown.jpg"
                      alt="STEP 4 - PLACEMENT"
                      title="STEP 4 - PLACEMENT"
                    />
                  </div>
                  <div className="tx">
                    <div className="t1">STEP 4 - PLACEMENT</div>
                    <div className="t2">
                    Whistle crown is secured in place.
                    </div>
                  </div>
                </div>
              </div>
            </SwiperSlide>
          </Swiper>
          <h2 className="highlight-text">Note: A short adaptation period may be needed before the permanent crown feels &amp; functions like a natural tooth.</h2>
        </div>
      </div>
    </section>

            {/* {productCategoryData.id === 2 ? (
              <section id="sec6" className="hp_sec4">
                <div className="container">
                  <div className="title">
                    <h2
                      dangerouslySetInnerHTML={{
                        __html: productCategoryData?.sec6_monial_head,
                      }}
                    />
                    <h3
                      dangerouslySetInnerHTML={{
                        __html: productCategoryData?.sec6_monial_subhead,
                      }}
                    />
                  </div>
                  <div className="swiper-container-wrapper">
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
                          slidesPerView: 3.5,
                          spaceBetween: 30,
                        },
                      }}
                      className="mySwiper"
                    >
                      {thirdGallery.map((data) => (
                        <SwiperSlide key={data.id}>
                          <div className="item">
                            <div className="pc">
                              <img
                                src={data?.mobile_img_url}
                                alt={data?.img_alt_text}
                                title={data?.img_title}
                              />
                            </div>
                            <div className="grad">
                              <img src="images/grad.png" alt="grad-img" />
                            </div>
                            <div
                              className="play"
                              onClick={() => openPopupVideo(data.image_url)}
                            >
                              <img src="images/btn_play.svg" alt="play-img" />
                            </div>
                            <div className="tx">
                              <div>{data.title}</div>
                              <div>{data.description}</div>
                            </div>
                          </div>
                        </SwiperSlide>
                      ))}
                    </Swiper>
                  </div>
                </div>
              </section>
            ) : (
              <></>
            )} */}
           

            {/* <section id="sec7" className="section sec6">
              <div className="container">
                <div className="title">
                  <h2
                    dangerouslySetInnerHTML={{
                      __html: productCategoryData?.sec7_reviews_head,
                    }}
                  />
                  <h3
                    dangerouslySetInnerHTML={{
                      __html: productCategoryData?.sec7_reviews_subhead,
                    }}
                  />
                </div>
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
            {/* <div className="star-rating">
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
            {/* <div className="clear"></div>
                          <div className="tx">{review.review}</div>
                        </div>
                      </SwiperSlide>
                    );
                  })}
                </Swiper> */}
            {/* <Link className="btn_1">View All</Link> */}
            {/* // </div> */}
            {/* // </section> */}
            <section id="sec7" className="section sec6">
      <div className="container">
        <div className="title">
          <h2>
            Real People, <span>Real Stories</span>
          </h2>
          <h3>Read what our customers have to say</h3>
        </div>
        <div className="swiper-container-wrapper">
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
            <SwiperSlide>
              <div className="item">
                <div className="nm_ct">
                  <div className="pc">
                    <img
                      src="https://whistlecontent.s3.ap-south-1.amazonaws.com/googleReview/1716992391_1715579797_doctor-icon_%281%29.jpg"
                     alt="Astha"
                      title="Astha"
                    />
                  </div>
                  <div className="nm">Astha</div>
                </div>
                <div className="star-rating">
  <div
    className="star-ratings"
    title="4 Stars"
    style={{
      position: "relative",
      boxSizing: "border-box",
      display: "inline-block",
    }}
  >
    <svg
      className="star-grad"
      style={{
        position: "absolute",
        zIndex: 0,
        width: "0px",
        height: "0px",
        visibility: "hidden",
      }}
    >
      <defs>
        <linearGradient
          id="starGrad510058719000979"
          x1="0%"
          y1="0%"
          x2="100%"
          y2="0%"
        >
          <stop
            offset="0%"
            className="stop-color-first"
            style={{
              stopColor: "rgb(255, 204, 53)",
              stopOpacity: 1,
            }}
          ></stop>
          <stop
            offset="0%"
            className="stop-color-first"
            style={{
              stopColor: "rgb(255, 204, 53)",
              stopOpacity: 1,
            }}
          ></stop>
          <stop
            offset="0%"
            className="stop-color-final"
            style={{
              stopColor: "rgb(203, 211, 227)",
              stopOpacity: 1,
            }}
          ></stop>
          <stop
            offset="100%"
            className="stop-color-final"
            style={{
              stopColor: "rgb(203, 211, 227)",
              stopOpacity: 1,
            }}
          ></stop>
        </linearGradient>
      </defs>
    </svg>
    {[...Array(4)].map((_, index) => (
      <div
        key={index}
        className="star-container"
        style={{
          position: "relative",
          display: "inline-block",
          verticalAlign: "middle",
          paddingRight: "3px",
        }}
      >
        <svg
          viewBox="0 0 51 48"
          className="widget-svg"
          style={{
            width: "22px",
            height: "22px",
            transition: "transform 0.2s ease-in-out",
          }}
        >
          <path
            className="star"
            d="m25,1 6,17h18l-14,11 5,17-15-10-15,10 5-17-14-11h18z"
            style={{
              fill: "rgb(255, 204, 53)",
              transition: "fill 0.2s ease-in-out",
            }}
          ></path>
        </svg>
      </div>
    ))}
    <div
      className="star-container"
      style={{
        position: "relative",
        display: "inline-block",
        verticalAlign: "middle",
        paddingLeft: "3px",
      }}
    >
      <svg
        viewBox="0 0 51 48"
        className="widget-svg"
        style={{
          width: "22px",
          height: "22px",
          transition: "transform 0.2s ease-in-out",
        }}
      >
        <path
          className="star"
          d="m25,1 6,17h18l-14,11 5,17-15-10-15,10 5-17-14-11h18z"
          style={{
            fill: "rgb(203, 211, 227)",
            transition: "fill 0.2s ease-in-out",
          }}
        ></path>
      </svg>
    </div>
  </div>
</div>

                <div className="clear"></div>
                <div className="tx">Whistle Crowns have completely transformed my smile. They blend with my natural teeth and feel incredibly strong. I couldn't be happier with the results!</div>
              </div>
            </SwiperSlide>
 <SwiperSlide>
              <div className="item">
                <div className="nm_ct">
                  <div className="pc">
                    <img
                              src="	https://whistlecontent.s3.ap-south-1.amazonaws.com/googleReview/1716992485_images.jpg"
                              alt="Tanvi"
                              title="Tanvi"
                            />
                  </div>
                  <div className="nm">Tanvi</div>
                </div>
                <div className="star-rating">
  <div
    className="star-ratings"
    title="4 Stars"
    style={{
      position: "relative",
      boxSizing: "border-box",
      display: "inline-block",
    }}
  >
    <svg
      className="star-grad"
      style={{
        position: "absolute",
        zIndex: 0,
        width: "0px",
        height: "0px",
        visibility: "hidden",
      }}
    >
      <defs>
        <linearGradient
          id="starGrad510058719000979"
          x1="0%"
          y1="0%"
          x2="100%"
          y2="0%"
        >
          <stop
            offset="0%"
            className="stop-color-first"
            style={{
              stopColor: "rgb(255, 204, 53)",
              stopOpacity: 1,
            }}
          ></stop>
          <stop
            offset="0%"
            className="stop-color-first"
            style={{
              stopColor: "rgb(255, 204, 53)",
              stopOpacity: 1,
            }}
          ></stop>
          <stop
            offset="0%"
            className="stop-color-final"
            style={{
              stopColor: "rgb(203, 211, 227)",
              stopOpacity: 1,
            }}
          ></stop>
          <stop
            offset="100%"
            className="stop-color-final"
            style={{
              stopColor: "rgb(203, 211, 227)",
              stopOpacity: 1,
            }}
          ></stop>
        </linearGradient>
      </defs>
    </svg>
    {[...Array(4)].map((_, index) => (
      <div
        key={index}
        className="star-container"
        style={{
          position: "relative",
          display: "inline-block",
          verticalAlign: "middle",
          paddingRight: "3px",
        }}
      >
        <svg
          viewBox="0 0 51 48"
          className="widget-svg"
          style={{
            width: "22px",
            height: "22px",
            transition: "transform 0.2s ease-in-out",
          }}
        >
          <path
            className="star"
            d="m25,1 6,17h18l-14,11 5,17-15-10-15,10 5-17-14-11h18z"
            style={{
              fill: "rgb(255, 204, 53)",
              transition: "fill 0.2s ease-in-out",
            }}
          ></path>
        </svg>
      </div>
    ))}
    <div
      className="star-container"
      style={{
        position: "relative",
        display: "inline-block",
        verticalAlign: "middle",
        paddingLeft: "3px",
      }}
    >
      <svg
        viewBox="0 0 51 48"
        className="widget-svg"
        style={{
          width: "22px",
          height: "22px",
          transition: "transform 0.2s ease-in-out",
        }}
      >
        <path
          className="star"
          d="m25,1 6,17h18l-14,11 5,17-15-10-15,10 5-17-14-11h18z"
          style={{
            fill: "rgb(203, 211, 227)",
            transition: "fill 0.2s ease-in-out",
          }}
        ></path>
      </svg>
    </div>
  </div>
</div>

                <div className="clear"></div>
                <div class="tx">After getting my Whistle Crown, I feel more confident than ever. The fit is perfect, and the crown looks just like my real teeth. Highly recommend!</div>
              </div>
            </SwiperSlide>
            <SwiperSlide>
              <div className="item">
                <div className="nm_ct">
                  <div className="pc">
                    <img
                              src="https://whistlecontent.s3.ap-south-1.amazonaws.com/googleReview/1716992436_Mariya-Agapova-Hero-HG-03-02-NEON-11.png"
                              alt="Myra"
                              title="Myra"
                            />
                  </div>
                  <div className="nm">Myra</div>
                </div>
                <div className="star-rating">
  <div
    className="star-ratings"
    title="4 Stars"
    style={{
      position: "relative",
      boxSizing: "border-box",
      display: "inline-block",
    }}
  >
    <svg
      className="star-grad"
      style={{
        position: "absolute",
        zIndex: 0,
        width: "0px",
        height: "0px",
        visibility: "hidden",
      }}
    >
      <defs>
        <linearGradient
          id="starGrad510058719000979"
          x1="0%"
          y1="0%"
          x2="100%"
          y2="0%"
        >
          <stop
            offset="0%"
            className="stop-color-first"
            style={{
              stopColor: "rgb(255, 204, 53)",
              stopOpacity: 1,
            }}
          ></stop>
          <stop
            offset="0%"
            className="stop-color-first"
            style={{
              stopColor: "rgb(255, 204, 53)",
              stopOpacity: 1,
            }}
          ></stop>
          <stop
            offset="0%"
            className="stop-color-final"
            style={{
              stopColor: "rgb(203, 211, 227)",
              stopOpacity: 1,
            }}
          ></stop>
          <stop
            offset="100%"
            className="stop-color-final"
            style={{
              stopColor: "rgb(203, 211, 227)",
              stopOpacity: 1,
            }}
          ></stop>
        </linearGradient>
      </defs>
    </svg>
    {[...Array(4)].map((_, index) => (
      <div
        key={index}
        className="star-container"
        style={{
          position: "relative",
          display: "inline-block",
          verticalAlign: "middle",
          paddingRight: "3px",
        }}
      >
        <svg
          viewBox="0 0 51 48"
          className="widget-svg"
          style={{
            width: "22px",
            height: "22px",
            transition: "transform 0.2s ease-in-out",
          }}
        >
          <path
            className="star"
            d="m25,1 6,17h18l-14,11 5,17-15-10-15,10 5-17-14-11h18z"
            style={{
              fill: "rgb(255, 204, 53)",
              transition: "fill 0.2s ease-in-out",
            }}
          ></path>
        </svg>
      </div>
    ))}
    <div
      className="star-container"
      style={{
        position: "relative",
        display: "inline-block",
        verticalAlign: "middle",
        paddingLeft: "3px",
      }}
    >
      <svg
        viewBox="0 0 51 48"
        className="widget-svg"
        style={{
          width: "22px",
          height: "22px",
          transition: "transform 0.2s ease-in-out",
        }}
      >
        <path
          className="star"
          d="m25,1 6,17h18l-14,11 5,17-15-10-15,10 5-17-14-11h18z"
          style={{
            fill: "rgb(203, 211, 227)",
            transition: "fill 0.2s ease-in-out",
          }}
        ></path>
      </svg>
    </div>
  </div>
</div>

                <div className="clear"></div>
                <div className="tx">Whistle Crowns are truly top-notch. The process was smooth, and now my crown feels like a natural part of my mouth. The appearance is outstanding!</div>
              </div>
            </SwiperSlide>
          </Swiper>
        </div>
      </div>
    </section>

            {/* {productCategoryData.id === 2 ? (
              <React.Fragment>
                <section id="sec8" className="section sec7">
                  <div className="container">
                    <div className="title">
                      <h2
                        dangerouslySetInnerHTML={{
                          __html: productCategoryData?.sec8_beforeafter_head,
                        }}
                      />
                      <h3
                        dangerouslySetInnerHTML={{
                          __html: productCategoryData?.sec8_beforeafter_subhead,
                        }}
                      />
                    </div>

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
                      {beforeAfterData.map((slide, index) => (
                        <SwiperSlide>
                          <div className="item" key={slide.id}>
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
                                src={slide.after_img}
                                alt={slide?.after_img_alt_text}
                                title={slide?.after_img_title}
                              />
                              <div className="lbl">After</div>
                            </div>
                            <div className="t1">{slide.title} </div>
                          </div>
                        </SwiperSlide>
                      ))}
                    </Swiper>
                  </div>
                </section>
              </React.Fragment>
            ) : (
              <></>
            )} */}
          


            {/* <section id="sec9" className="section sec8">
              <div className="container">
                <div className="title">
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
                </div>

                <div
                  dangerouslySetInnerHTML={{
                    __html: productCategoryData?.sec9_comparison_table,
                  }}
                />
                <h2
                  class="highlight-text"
                  dangerouslySetInnerHTML={{
                    __html: productCategoryData?.sec9_comparison_footer,
                  }}
                />
              </div>
            </section> */}
            <section id="sec9" className="section sec8">
              <div className="container">
                <div className="title">
                  <h2>
                  Why <span>Whistle</span>
                  </h2>
                  <h3>
                  Discover The Whistle Difference
                  </h3>
                </div>
                <div>
                <table>
  <tbody>
    <tr className="hd">
      <td>&nbsp;</td>
      <td>Whistle Crowns</td>
      <td>Other Crowns</td>
    </tr>
    <tr>
      <td>Features</td>
      <td>
        <img
          src="https://whistlecontent.s3.ap-south-1.amazonaws.com/s3gallery/1714149785_crown_revised.png"
          alt="Whistle Crowns"
        />
      </td>
      <td>
        <img
          src="https://whistlecontent.s3.ap-south-1.amazonaws.com/s3gallery/1713895275_crown-1.png"
          alt="Other Crowns"
        />
      </td>
    </tr>
    <tr>
      <td>Natural Biting Force</td>
      <td>
        <img src="/images/ic_tick.svg" alt="tick" />
      </td>
      <td>
        <img src="/images/ic_x.svg" alt="cross" />
      </td>
    </tr>
    <tr>
      <td>Natural Look</td>
      <td>
        <img src="/images/ic_tick.svg" alt="tick" />
      </td>
      <td>
        <img src="/images/ic_x.svg" alt="cross" />
      </td>
    </tr>
    <tr>
      <td>Perfect Fit &amp; Contour</td>
      <td>
        <img src="/images/ic_tick.svg" alt="tick" />
      </td>
      <td>
        <img src="/images/ic_x.svg" alt="cross" />
      </td>
    </tr>
    <tr>
      <td>Stain resistant</td>
      <td>
        <img src="/images/ic_tick.svg" alt="tick" />
      </td>
      <td>
        <img src="/images/ic_x.svg" alt="cross" />
      </td>
    </tr>
    <tr>
      <td>Durability</td>
      <td>
        <img src="/images/ic_tick.svg" alt="tick" />
      </td>
      <td>
        <img src="/images/ic_x.svg" alt="cross" />
      </td>
    </tr>
  </tbody>
</table>

                </div>
              
              </div>
            </section>

            {/* <Faq faqCategoryId={pid} sectionId="sec10" /> */}
            <section id="sec10" className="section sec9">
      <div className="container">
        <div className="title">
          <h1>
            Got questions? <span>We’ve got answers</span>
          </h1>
        </div>
        <div className="ct">
  <div className="acc">
    <div
      className="acc_btn js-toggle"
      onClick={() => handleToggle(1)}
    >
      How long does a tooth crown last?
    </div>
    {activeToggle === 1 && (
      <div className="acc_tx">
        <div className="t1">
          The lifespan of dental crowns varies depending on the type of material and the patient's oral hygiene. On average, crowns can last between 5 to 15 years.
        </div>
      </div>
    )}
  </div>

  <div className="acc">
    <div
      className="acc_btn js-toggle"
      onClick={() => handleToggle(2)}
    >
      Is it painful to get a crown?
    </div>
    {activeToggle === 2 && (
      <div className="acc_tx">
        <div className="t1">
          Getting a dental crown is not typically painful. The procedure involves numbing the area with local anesthesia, and patients may experience some discomfort during the tooth preparation and placement of the temporary crown. However, once the permanent crown is in place, the patient should not feel pain.
        </div>
      </div>
    )}
  </div>

  <div className="acc">
    <div
      className="acc_btn js-toggle"
      onClick={() => handleToggle(3)}
    >
      What are the three types of dental crowns?
    </div>
    {activeToggle === 3 && (
      <div className="acc_tx">
        <div className="t1">
          1. Porcelain-fused-to-metal (PFM)<br/>
          2. All-ceramic<br/>
          3. Zirconia
        </div>
      </div>
    )}
  </div>

  <div className="acc">
    <div
      className="acc_btn js-toggle"
      onClick={() => handleToggle(4)}
    >
      Are dental crowns a good idea?
    </div>
    {activeToggle === 4 && (
      <div className="acc_tx">
        <div className="t1">
          Dental crowns are a good idea for patients who need to restore a damaged tooth's function, strength, and appearance. They can also support a dental bridge or protect a weak tooth from fracturing.
        </div>
      </div>
    )}
  </div>

  <div className="acc">
    <div
      className="acc_btn js-toggle"
      onClick={() => handleToggle(5)}
    >
      Are dental crowns expensive?
    </div>
    {activeToggle === 5 && (
      <div className="acc_tx">
        <div className="t1">
          The cost of dental crowns varies depending on the type of material, brand, and quality.
        </div>
      </div>
    )}
  </div>

  <div className="acc">
    <div
      className="acc_btn js-toggle"
      onClick={() => handleToggle(6)}
    >
      Why are dental crowns so expensive?
    </div>
    {activeToggle === 6 && (
      <div className="acc_tx">
        <div className="t1">
          Dental crowns can be expensive due to the materials used, the skill and time required for the procedure, and the need for specialized equipment and laboratory work.
        </div>
      </div>
    )}
  </div>

  <div className="acc">
    <div
      className="acc_btn js-toggle"
      onClick={() => handleToggle(7)}
    >
      Why do dental crowns last longer in some cases?
    </div>
    {activeToggle === 7 && (
      <div className="acc_tx">
        <div className="t1">
          Dental crowns can last longer in cases where patients maintain good oral hygiene, avoid damaging habits like smoking or using teeth as tools, and visit their dentist regularly for check-ups and cleanings.
        </div>
      </div>
    )}
  </div>
</div>

      </div>
    </section>
          </div>

          {bookingPopupVisible && (
            <div className="popup_call">
              <div className="ct">
                <div className="cl">
                  <img
                    onClick={closeBookingPopup}
                    src="/images/frm_close.svg"
                    alt="close-img"
                  />
                </div>
                <div className="lt"></div>
                <div
                  className={`rt position-relative ${
                    loadings ? "overflow-hidden" : ""
                  }`}
                >
                  <form onSubmit={handleBookingForm}>
                    {sucessMessage && (
                      <div className="alert alert-success" role="alert">
                        {sucessMessage}
                      </div>
                    )}

                    <div className="t1">
                      <span>Your smile</span> transformation starts with a scan
                    </div>
                    <div className="t2">
                      <span>Book a Free</span> 3D Scan & Ortho Consult at{" "}
                      <span>Home or a Clove Clinic</span>
                    </div>
                    <div className="bx">
                      <div className="ic">
                        <img src="/images/frm_name.svg" alt="name-img" />
                      </div>
                      <input
                        className="inp"
                        type="text"
                        placeholder="enter your name *"
                        name="name"
                        value={formData.name}
                        maxLength={50}
                        onChange={handleInputChange}
                        ref={errors.name ? errorRef : null}
                      />
                    </div>
                    {errors.name && <div className="error">{errors.name}</div>}

                    <div className="bx ph">
                      <div className="ic">
                        <img src="/images/frm_phone.svg" alt="phone-img" />
                      </div>
                      <div className="cc">+91</div>
                      <input
                        className="inp"
                        type="text"
                        placeholder="enter mobile number *"
                        name="phoneNumber"
                        maxLength={15}
                        value={formData.phoneNumber}
                        onChange={handleInputChange}
                      />
                    </div>
                    {errors.phoneNumber && (
                      <div className="error">{errors.phoneNumber}</div>
                    )}

                    <div className="bx">
                      <div className="ic">
                        <img src="/images/frm_city.svg" alt="city-img" />
                      </div>
                      <select
                        name="city"
                        value={formData.city}
                        onChange={handleInputChange}
                      >
                        <option value="">Choose City</option>
                        {cityList.map((city, index) => {
                          return (
                            <option key={index} value={city.city}>
                              {city.city}
                            </option>
                          );
                        })}
                      </select>
                    </div>
                    {errors.city && <div className="error">{errors.city}</div>}

                    {!isSubmit && (
                      <>
                        <div className="agree">
                          <div className="l">
                            <label className="frm_cnt">
                              <input
                                type="checkbox"
                                name="isConsent"
                                checked={formData.isConsent}
                                onClick={handleInputChange}
                              />
                              <span className="checkmark"></span>
                            </label>
                          </div>
                          <div className="r">
                            I hereby consent to receive calls / messages from
                            Whistle and its partners and override DND settings.
                          </div>
                        </div>
                        {errors.isConsent && (
                          <div className="error">{errors.isConsent}</div>
                        )}
                        <button type="submit">Send OTP</button>
                      </>
                    )}

                    {isSubmit && (
                      <>
                        <div className="bxs-otp">
                          {/* <div className="ic">
                       
                      </div> */}
                          <input
                            className="inp otp-input"
                            type="text"
                            placeholder="Enter OTP *"
                            name="otp"
                            value={formData.otp}
                            onChange={handleInputChange}
                            maxLength={6}
                          />
                        </div>
                        {otpMessage && (
                          <div
                            className={`otp-message ${
                              otpMessage === "OTP Verification Failed"
                                ? "failed-message"
                                : ""
                            }`}
                          >
                            {otpMessage}
                          </div>
                        )}
                        {errors.otp && (
                          <div className="error">{errors.otp}</div>
                        )}
                        <div className="fd4">
                          You can resend OTP after:
                          {minutes < 10 ? "0" : ""}
                          {minutes}:{seconds < 10 ? "0" : ""}
                          {seconds}
                          {/* You can resend OTP after : 00:00 */}
                        </div>
                        <div className="otp-button">
                          {verified ? (
                            <button
                              className={`r1 ${
                                !timerActive ? "disabled-button" : ""
                              }`}
                              onClick={handleResendClick}
                            >
                              Resend
                            </button>
                          ) : (
                            <button
                              className={`r1 ${
                                timerActive ? "disabled-button" : ""
                              }`}
                              onClick={handleResendClick}
                            >
                              Resend
                            </button>
                          )}

                          <button
                            className={`r1 ${
                              !timerActive ? "disabled-button" : ""
                            }`}
                            onClick={handleVerifyOtp}
                          >
                            Verify OTP
                          </button>
                        </div>
                        <div className="agree">
                          <div className="l">
                            <label className="frm_cnt">
                              <input
                                type="checkbox"
                                name="isConsent"
                                checked={formData.isConsent}
                                onClick={handleInputChange}
                              />
                              <span className="checkmark"></span>
                            </label>
                          </div>
                          <div className="r">
                            I hereby consent to receive calls / messages from
                            Whistle and its partners and override DND settings.
                          </div>
                        </div>
                        {errors.isConsent && (
                          <div className="error">{errors.isConsent}</div>
                        )}
                      </>
                    )}
                  </form>
                </div>
              </div>
            </div>
          )}

          {detailsPopupVisible && (
            <div className="popup_call viewdetail">
              <div className="ct">
                <div className="cl">
                  <img
                    onClick={closeDetailsPopup}
                    src="/images/frm_close.svg"
                    alt="close-img"
                  />
                </div>
                <div className="lt">
                  <div className="pc">
                    <img
                      src={selectedProduct?.image_url}
                      alt={selectedProduct?.img_alt_text}
                      title={selectedProduct?.img_title}
                    />
                  </div>
                  <div className="t1">{selectedProduct.name}</div>
                  <div className="t2">{selectedProduct.description}</div>

                  {selectedProduct?.product_category_id === 2 ? (
                    <React.Fragment>
                      <div className="t3">Treatment Duration</div>
                    </React.Fragment>
                  ) : (
                    <></>
                  )}

                  {selectedProduct?.product_category_id === 2 ? (
                    <React.Fragment>
                      <div className="t4">
                        {selectedProduct.treatment_duration} (avg.)
                      </div>
                    </React.Fragment>
                  ) : (
                    <React.Fragment>
                      <div className="t4">
                        {selectedProduct.treatment_duration}
                      </div>
                    </React.Fragment>
                  )}

                  <div className="clear"></div>
                  <div
                    style={{ cursor: "pointer" }}
                    onClick={() => openBookingPopup(selectedProduct)}
                    className="btn_1"
                  >
                    Book Now
                  </div>
                </div>
                <div
                  className="rt"
                  dangerouslySetInnerHTML={{
                    __html: selectedProduct.product_details,
                  }}
                />
              </div>
            </div>
          )}
        </>
      )}
      <Footer />
    </>
  );
};

export default ClearAligners;
