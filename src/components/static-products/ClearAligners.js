      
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

import "../../Braces.css";
import Form3 from "../Form3";




const ClearAligners = () => {
  const slug = "aligners"; // Access the id parameter from the URL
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
  const [isSubmitting, setIsSubmitting] = useState(false);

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
  const data = [
    { feature: "Self Ligating Brackets", whistle: true, otherBrands: true },
    { feature: "Custom Indirect Bonding Braces Positioner", whistle: true, otherBrands: false },
    { feature: "Digital Treatment Planning Support", whistle: true, otherBrands: false },
    { feature: "Care Kit Included", whistle: true, otherBrands: false },
    { feature: "Retainers For Post-treatment Care", whistle: true, otherBrands: false },

  ];
  const [formText, setFormText] = useState({
    form3: {
      position: "top",
      subtitle: "Start your journey today with a consultation from our expert orthodontists. Let us help you choose the right braces for your needs",
      title: "Schedule a Consultation",
      buttonText: "Book Consultation Now !"
    },
    form2: {
      position: "bottom",
      title: "Find a Clinic Near You",
      buttonText: "Search Now"
    },
    form1: {
      title: "Book Free Consultation",
      buttonText: "Book Now",
      clickText: "Book Free Orthodontist Consultation"
    },
    form4: {
      title: "Get Free Aligner Specialist Consult",
      buttonText: "Book Now",
      clickText: "Book Free Aligner Consultation"
    },
    form5: {
      title: "Get Free Aligner Specialist Consult",
      buttonText: "Book Now",
      clickText: "Book Free Aligner Consultation"
    },
    form6: {
      title: "Get Free Aligner Specialist Consult",
      buttonText: "Book Now",
      clickText: "Book Free Aligner Consultation"
    },
    form7: {
      title: "Book Free 3D Scan Now",
      buttonText: "Book Now",
      clickText: "Book Free Scan at Home"
    },
    form8: {
      title: "Find Clinic Nearby",
      buttonText: "Book Free 3D Scan",
      clickText: "Book Free Scan at Clinic"
    },
    cost_form_title: 'Cost Calculator',
    cost_form_button_text: 'Get Cost Estimate'
  })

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
  const handleFormSubmit = async (e) => {
    try {
      e.preventDefault();
      setIsSubmitting(true);
      //const newErrors = {};
      const formId = e.target.id;

      const newErrors = errors[formId] || {};
      // const formErrors = errors[formId] || {};


      const data = new FormData(e.target);
      // console.log("FormData entries:", Array.from(data.entries()));

      const formData = Object.fromEntries(data.entries());
      // console.log(formData);
      if (formData.name.trim() === "") {
        newErrors.name = "Name is required";
      }
      if (formData.phoneNumber.trim() === "") {
        newErrors.phoneNumber = "Phone number is required";
      } else if (!/^\d{10}$/.test(formData.phoneNumber)) {
        newErrors.phoneNumber = "Phone number must be 10 digits";
      } else if (!/^[6-9][0-9]{9}$/.test(formData.phoneNumber)) {
        newErrors.phoneNumber = "Invalid phone number";
      }



      // Validate Checkbox 1
      if (!formData.isConsent1) {
        newErrors.isConsent1 = "Please confirm that you are not a robot";
      }

      // Set form-specific error messages
      setErrors((prevErrors) => ({ ...prevErrors, [formId]: newErrors }));

      const urlParams = new URLSearchParams(window.location.search);
      const utmSource = urlParams.get("utm_source");
      const utmMedium = urlParams.get("utm_medium");
      const utmCampaign = urlParams.get("utm_campaign");
      const gadSource = urlParams.get("gad_source");
      const gclid = urlParams.get("gclid");
      const utmTerm = urlParams.get("utm_term");
      const data1 = {
        name: formData.name,
        mobile: formData.phoneNumber,
        utm_source: utmSource,
        utm_medium: utmMedium,
        utm_campaign: utmCampaign,
        gad_source: gadSource,
        gclid: gclid,
        utm_term: utmTerm,
        verify_user: formData.captcha,
        form_type: "Braces_page",
        corrpoate: null,
        form_id: formId,
      }

      if (Object.keys(newErrors).length === 0) {

        const bookingResult = await axios({
          method: "post",
          url: `${process.env.REACT_APP_API_URL}ProductsLanding`,
          headers: {
            "Content-Type": "application/json",
          },
          data: {
            name: formData.name,
            mobile: formData.phoneNumber,
            utm_source: utmSource,
            utm_medium: utmMedium,
            utm_campaign: utmCampaign,
            gad_source: gadSource,
            gclid: gclid,
            utm_term: utmTerm,
            verify_user: formData.captcha,
            form_type: "landing_page",
            corrpoate: null,
            form_id: formId,
            did: '911138367145',
            skill: 'metan',
          },
        });
        if (bookingResult.status === 201) {
          setSucessMessage("Booking Data has been successfully added");
          setTimeout(() => {
            navigate("/thank-you");
            setSucessMessage(null);
          }, 1000);
          // setLoadings(false);
        } else {
          console.error("Failed to submit form: ", bookingResult.status);
          setSucessMessage("Booking Data has been successfully added");
          setTimeout(() => {
            navigate("/thank-you");
            setSucessMessage(null);
          }, 1000);
        }
      }
    } catch (error) {
      setSucessMessage("Booking Data has been successfully added");
      setTimeout(() => {
        navigate("/thank-you");
        setSucessMessage(null);
      }, 1000);
      console.error("Error submitting form: ", error);
    } finally {
      setIsSubmitting(false);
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
              <div class="pc">
                <img
                  class="img-desktop"
                  src="/images/braces_banner_desk.png"
                  alt="Product  Aligner Banner"
                  title="Product  Aligner Banner"
                />
                <img
                  class="img-mobile"
                  src="/images/braces_banner_mob.png"
                  alt="Product  Aligner Banner"
                  title="Product  Aligner Banner"
                />
              </div>


              {/* <div class="container">
                <h1>You deserve a smile that makes you want to smile</h1>
              </div> */}
            </section>

            <div id="topnavpos"></div>


            <section id="sec1" className="section sec1">
              <div className="container clearfix">
                <div className="lt title lessmargin">
                  <div className="heading">
                    <h2>
                      Not just Braces:<br />A comprehensive system
                    </h2>
                    <h3>Choosing Whistle Braces means a complete orthodontic solution, from your first consultation to  post-treatment care.</h3>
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
                              src="images/braces_sec11.png"
                              alt="Med Tech Excellence"
                              title="Med Tech Excellence"
                            />
                          </div>
                          <div className="tx">
                            <div className="t2">
                              Faster Alignment with  Self-Ligating Ceramic Brackets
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
                              src="images/braces_sec12.png"
                              alt="Advanced Manufacturing"
                              title="Advanced Manufacturing"
                            />
                          </div>
                          <div className="tx">
                            <div className="t2">
                              Precision Placement with the  PrecisionFit Braces Positioner.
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
                              src="images/braces_sec13.png"
                              alt="Braces Care Kits"
                              title="Braces Care Kits"
                            />
                          </div>
                          <div className="tx">
                            <div className="t2">
                              Comfortable Low-Profile  Brackets with Reduced Friction.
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
                              src="images/braces_sec14.png"
                              alt="Post Treatment Retainers"
                              title="Post Treatment Retainers"
                            />
                          </div>
                          <div className="tx">
                            <div className="t2">
                              Fewer Adjustments and Orthodontist Visits.
                            </div>
                          </div>
                        </div>
                      </div>
                    </SwiperSlide>
                  </Swiper>
                </div>
              </div>
            </section>

            {/* Section 3 */}
            <section className="section3Container container">
              <div className="section3Div">
                <div className="section3InfoDiv">
                  <div className='section3LogoDiv'>
                    <svg xmlns="http://www.w3.org/2000/svg" width="211" height="30" viewBox="0 0 211 30" fill="none">
                      <path d="M109.137 0.221344V26.2185" stroke="#7D66AA" stroke-miterlimit="10" />
                      <path d="M97.5283 4.63541H99.0542V4.90819H98.4547V6.43438H98.1278V4.90819H97.5283V4.63541ZM99.3269 4.63541H99.8173L100.253 5.99794L100.744 4.63541H101.234V6.43438H100.907V5.01729L100.471 6.43438H100.144L99.7085 5.01729V6.43438H99.3812V4.63541H99.3269Z" fill="#7D66AA" />
                      <path d="M34.7411 7.63325C32.561 7.63325 31.2531 8.39656 30.0541 9.97709L29.8904 10.1946C29.8904 10.1946 29.8907 10.2493 29.8362 10.3038L29.7271 10.4674V10.3038V2.01948C29.7271 1.74698 29.5089 1.52916 29.2364 1.52916H25.803C25.5305 1.52916 25.3125 1.74698 25.3125 2.01948V24.4193C25.3125 24.6919 25.5305 24.9103 25.803 24.9103H29.2364C29.5089 24.9103 29.7271 24.6919 29.7271 24.4193V15.3726C29.7271 13.0836 31.1441 11.5026 33.1607 11.5026C35.1772 11.5026 36.1036 12.7565 36.1036 14.6096V24.4193C36.1036 24.6919 36.3218 24.9103 36.5943 24.9103H40.0279C40.3004 24.9103 40.5182 24.6919 40.5182 24.4193V13.9556C40.5182 10.304 38.1746 7.63325 34.6865 7.63325" fill="#7D66AA" />
                      <path d="M43.0815 8.1237H46.5151C46.7876 8.1237 47.0054 8.34218 47.0054 8.61468V24.4195C47.0054 24.692 46.7876 24.9105 46.5151 24.9105H43.0815C42.809 24.9105 42.5908 24.692 42.5908 24.4195V8.61468C42.5908 8.34218 42.809 8.1237 43.0815 8.1237Z" fill="#7D66AA" />
                      <path d="M48.8043 19.0239H51.9109C51.9109 19.0239 52.3467 19.1878 52.4012 19.4058C52.8372 21.0953 54.1454 21.8035 55.9984 21.8035C57.9605 21.8035 59.1051 21.0406 59.1051 19.8415C59.1051 18.261 56.9795 18.0428 54.6905 17.6068C51.6929 17.0073 48.6952 16.1902 48.6952 12.5386C48.6952 8.88701 51.6928 7.14303 55.5623 7.14303C59.7044 7.14303 62.157 9.10459 62.702 12.1021C62.7565 12.4292 62.5387 12.7022 62.2117 12.7022H59.2138C59.2138 12.7022 58.778 12.5383 58.7235 12.2658C58.3965 10.7943 57.3064 10.1947 55.5623 10.1947C53.8183 10.1947 52.674 10.8486 52.674 12.0476C52.674 13.4646 54.9084 13.6281 57.3064 14.1187C60.1405 14.7182 63.2472 15.4817 63.2472 19.4603C63.2472 22.8394 60.3584 24.8559 56.1618 24.8559C51.5292 24.8559 48.8587 22.7304 48.3682 19.5149C48.3682 19.1879 48.5863 18.9148 48.8588 18.9148" fill="#7D66AA" />
                      <path d="M63.8987 8.12369H65.2067C65.4792 8.12369 65.697 7.90587 65.697 7.63336V3.43667C65.697 3.16417 65.9152 2.94635 66.1877 2.94635H69.5122C69.7847 2.94635 70.0028 3.16417 70.0028 3.43667V7.63336C70.0028 7.90587 70.2206 8.12369 70.4931 8.12369H72.3463C72.6188 8.12369 72.8366 8.34217 72.8366 8.61468V10.5221C72.8366 10.7946 72.6188 11.0124 72.3463 11.0124H70.4931C70.2206 11.0124 70.0028 11.2302 70.0028 11.5027V19.8961C70.0028 21.1496 70.7113 21.5853 71.6923 21.5853C71.9648 21.5853 72.2374 21.5853 72.4554 21.5853C72.7279 21.5853 73.0003 21.8038 73.0003 22.0763V24.3103C73.0003 24.5829 72.7822 24.8013 72.5097 24.8013C72.0191 24.8013 71.2562 24.8013 70.2207 24.8013C68.0407 24.8013 65.6428 23.9294 65.6428 20.7683V11.3936C65.6428 11.1211 65.4246 10.9033 65.1521 10.9033H63.8442C63.5717 10.9033 63.3535 10.6855 63.3535 10.413V8.50557C63.3535 8.23306 63.5717 8.01458 63.8442 8.01458" fill="#7D66AA" />
                      <path d="M75.7817 1.47467H79.2153C79.4878 1.47467 79.7056 1.69249 79.7056 1.96499V24.3649C79.7056 24.6374 79.4878 24.8558 79.2153 24.8558H75.7817C75.5092 24.8558 75.291 24.6374 75.291 24.3649V1.96499C75.291 1.69249 75.5092 1.47467 75.7817 1.47467Z" fill="#7D66AA" />
                      <path d="M82.8658 19.4058H86.0816C86.0816 19.4058 86.5174 19.5144 86.6264 19.7324C87.1714 20.8225 88.1525 21.4769 89.733 21.4769C91.3136 21.4769 92.5127 20.8224 93.2212 19.6779C93.3302 19.5144 93.548 19.4058 93.7115 19.4058H96.9818C97.4178 19.4058 97.6902 19.8413 97.5267 20.2773C96.2186 23.0569 93.5481 24.9105 89.6785 24.9105C85.8089 24.9105 83.1929 22.8394 82.2664 20.1689C82.1574 19.7874 82.4298 19.3512 82.8113 19.3512" fill="#7D66AA" />
                      <path d="M92.8939 14.1732H86.6262C86.2992 14.1732 86.0265 13.8462 86.1355 13.5192C86.626 11.7207 87.7706 10.5766 89.8961 10.5766C91.7491 10.5766 93.0573 11.7752 93.3843 13.5738C93.4388 13.9008 93.2209 14.1732 92.8939 14.1732ZM89.8416 7.14303C84.9365 7.14303 81.5576 11.0126 81.5576 16.0267C81.5576 16.7352 82.157 17.2801 82.811 17.2801H97.5809C97.8535 17.2801 98.1258 17.0623 98.0713 16.7353C97.9078 11.0127 95.0194 7.14303 89.7873 7.14303" fill="#7D66AA" />
                      <path d="M23.2419 8.1237H19.9718C19.9718 8.1237 19.5358 8.28757 19.4813 8.50558L16.6473 19.2421L13.7588 8.50558C13.7588 8.50558 13.4863 8.1237 13.2683 8.1237H10.2706C10.2706 8.1237 9.83465 8.28757 9.78015 8.50558L7.0551 19.2421L4.33004 8.50558C4.33004 8.50558 4.05756 8.1237 3.83955 8.1237H0.514902C0.187896 8.1237 -0.0845898 8.45068 0.0244123 8.77768L4.65704 24.5831C4.65704 24.5831 4.92952 24.965 5.14753 24.965H8.41762C8.41762 24.965 8.85361 24.8011 8.90811 24.5831L11.0881 16.6807C11.4151 15.4817 11.7967 14.1191 11.8512 13.8466V13.792V13.6829L11.9602 14.0102C12.0692 14.4462 12.3962 15.6998 12.6687 16.7353L14.7943 24.6377C14.7943 24.6377 15.0668 25.0189 15.2848 25.0189H18.5549C18.5549 25.0189 18.9909 24.8557 19.0454 24.6377L23.7324 8.83224C23.8414 8.50523 23.5689 8.17825 23.2419 8.17825" fill="#7D66AA" />
                      <path d="M43.1894 1.47467H46.4597C46.7867 1.47467 47.0046 1.74704 47.0046 2.01955V4.85371C47.0046 5.18072 46.7322 5.39859 46.4597 5.39859H43.1894C42.8624 5.39859 42.6445 5.12622 42.6445 4.85371V2.01955C42.6445 1.69254 42.9169 1.47467 43.1894 1.47467Z" fill="#7D66AA" />
                      <path d="M119.539 23.0577V21.0913H124.694C125.67 21.0913 126.429 20.8275 126.973 20.2999C127.532 19.7724 127.812 19.0529 127.812 18.1417C127.812 17.1825 127.516 16.4151 126.925 15.8396C126.349 15.264 125.558 14.9763 124.551 14.9763H119.539V13.0578H124.311C125.286 13.0578 126.037 12.826 126.565 12.3624C127.108 11.8828 127.38 11.2033 127.38 10.324C127.38 9.49272 127.124 8.86124 126.613 8.42959C126.117 7.98195 125.382 7.75814 124.407 7.75814H119.539V5.79174H124.79C126.357 5.79174 127.604 6.17542 128.531 6.9428C129.459 7.69419 129.922 8.72535 129.922 10.0363C129.922 10.8676 129.73 11.603 129.347 12.2425C128.979 12.866 128.467 13.3536 127.812 13.7053C127.156 14.041 126.413 14.2089 125.582 14.2089L125.702 13.7053C126.597 13.7053 127.396 13.9131 128.1 14.3288C128.803 14.7285 129.363 15.28 129.778 15.9834C130.194 16.6869 130.402 17.5022 130.402 18.4294C130.402 19.3407 130.178 20.148 129.73 20.8515C129.299 21.5549 128.683 22.0985 127.884 22.4821C127.084 22.8658 126.157 23.0577 125.102 23.0577H119.539ZM117.668 23.0577V5.79174H120.21V23.0577H117.668ZM133.03 23.0577V5.79174H139.84C141.087 5.79174 142.151 5.99957 143.03 6.41523C143.909 6.8149 144.589 7.38244 145.068 8.11784C145.548 8.83726 145.788 9.69256 145.788 10.6838C145.788 11.6749 145.548 12.5382 145.068 13.2736C144.589 14.009 143.909 14.5846 143.03 15.0002C142.151 15.4159 141.087 15.6237 139.84 15.6237H134.948V13.5614H139.769C140.92 13.5614 141.791 13.3136 142.382 12.818C142.99 12.3064 143.294 11.603 143.294 10.7077C143.294 9.81246 142.998 9.11703 142.406 8.62143C141.815 8.12584 140.936 7.87804 139.769 7.87804H135.572V23.0577H133.03ZM143.006 23.0577L134.589 14.3528H137.682L146.651 23.0577H143.006ZM147.878 23.0577L154.376 5.79174H156.583L150.372 23.0577H147.878ZM161.235 23.0577L155.024 5.79174H157.35L163.873 23.0577H161.235ZM151.163 16.1753H160.419V18.2856H151.163V16.1753ZM173.02 23.2975C171.821 23.2975 170.71 23.0817 169.687 22.65C168.664 22.2024 167.776 21.5869 167.025 20.8035C166.29 20.0042 165.714 19.0609 165.298 17.9738C164.883 16.8867 164.675 15.6957 164.675 14.4007C164.675 13.1058 164.875 11.9227 165.274 10.8516C165.69 9.7645 166.266 8.82926 167.001 8.0459C167.752 7.24655 168.64 6.63105 169.663 6.1994C170.686 5.76776 171.797 5.55193 172.996 5.55193C174.339 5.55193 175.546 5.82371 176.617 6.36727C177.688 6.89484 178.56 7.64623 179.231 8.62143C179.918 9.59664 180.342 10.7317 180.502 12.0267H178.008C177.8 10.6678 177.249 9.61263 176.353 8.86124C175.474 8.09386 174.363 7.71017 173.02 7.71017C171.885 7.71017 170.878 7.98995 169.999 8.54949C169.135 9.09305 168.464 9.86842 167.984 10.8756C167.505 11.8668 167.265 13.0418 167.265 14.4007C167.265 15.7436 167.505 16.9267 167.984 17.9498C168.48 18.957 169.159 19.7404 170.023 20.2999C170.886 20.8595 171.885 21.1392 173.02 21.1392C174.363 21.1392 175.482 20.7635 176.377 20.0122C177.289 19.2448 177.84 18.1816 178.032 16.8228H180.55C180.374 18.1337 179.942 19.2768 179.255 20.252C178.568 21.2112 177.688 21.9626 176.617 22.5061C175.562 23.0337 174.363 23.2975 173.02 23.2975ZM183.263 23.0577V5.79174H185.805V23.0577H183.263ZM184.51 23.0577V20.9714H195.253V23.0577H184.51ZM184.51 15.1681V13.0818H194.39V15.1681H184.51ZM184.51 7.87804V5.79174H195.038V7.87804H184.51ZM203.807 23.2735C201.729 23.2735 200.066 22.7779 198.819 21.7867C197.572 20.7955 196.845 19.3807 196.637 17.5422H199.107C199.251 18.7412 199.731 19.6525 200.546 20.2759C201.361 20.8994 202.464 21.2112 203.855 21.2112C205.022 21.2112 205.902 20.9954 206.493 20.5637C207.101 20.1321 207.404 19.5166 207.404 18.7172C207.404 17.9978 207.205 17.4303 206.805 17.0146C206.405 16.5829 205.774 16.2312 204.91 15.9595L201.913 15.0002C200.378 14.5046 199.251 13.8811 198.532 13.1298C197.812 12.3784 197.452 11.4271 197.452 10.2761C197.452 9.30088 197.692 8.46156 198.172 7.75814C198.667 7.05471 199.355 6.51115 200.234 6.12746C201.129 5.72779 202.169 5.52795 203.352 5.52795C205.174 5.52795 206.629 5.99157 207.716 6.91882C208.819 7.83008 209.451 9.10104 209.611 10.7317H207.141C206.949 9.6446 206.533 8.85324 205.894 8.35765C205.254 7.84606 204.375 7.59027 203.256 7.59027C202.201 7.59027 201.377 7.7981 200.786 8.21376C200.194 8.62943 199.898 9.21295 199.898 9.96434C199.898 10.5718 200.09 11.0834 200.474 11.4991C200.874 11.8988 201.529 12.2425 202.44 12.5302L205.582 13.5374C207.037 14.0011 208.108 14.6325 208.795 15.4319C209.499 16.2312 209.85 17.2384 209.85 18.4534C209.85 19.9882 209.323 21.1792 208.268 22.0265C207.213 22.8578 205.726 23.2735 203.807 23.2735Z" fill="#7D66AA" />
                    </svg>
                  </div>
                  <h1>The Future of Braces Treatment</h1>
                  <div className="section3Content">
                    <p>Whistle Braces offer faster results, advanced comfort, and easy care.</p>
                    <p>
                      Choose discreet Ceramic Zirconia or reliable Metal Braces tailored for
                      you.
                    </p>
                  </div>
                </div>
                <div className="sectionImageDiv">
                  <img
                    src='./images/section3Image.png'
                    alt="Braces Illustration"
                  />
                </div>
              </div>
            </section>


            {/* Section 4 */}
            <section className="section4Container container">
              {/* Heading */}
              <div className="section4Div">
                <div className="heading">
                  <p className="subheading">The Power of Self-Ligating Technology</p>
                  <h2>Why Whistle Braces<br />Work Faster and More Comfortably</h2>
                </div>

                {/* Features */}
                <div className="features">
                  {/* Feature 1 */}
                  <div className="feature">
                    <img src='./images/section4Img1.png' alt="Faster Results" />
                    <div className="featureInfo">
                      <h3>Faster Results</h3>
                      <p>Advanced technology for quicker tooth movement.</p>
                    </div>
                  </div>

                  {/* Feature 2 */}
                  <div className="feature">
                    <img src='./images/section4Img2.png' alt="Fewer Appointments" />
                    <div className="featureInfo">
                      <h3>Fewer Appointments</h3>
                      <p>Less adjustments mean fewer visits to the clinic.</p>
                    </div>
                  </div>

                  {/* Feature 3 */}
                  <div className="feature">
                    <img src='./images/section4Img3.png' alt="Easy Maintenance" />
                    <div className="featureInfo">
                      <h3>Easy Maintenance</h3>
                      <p>Simplified oral hygiene for a healthier smile.</p>
                    </div>
                  </div>
                </div>
              </div>
              {/* Section 5 */}
              {/* section.section5Container */}
              <div className="section5Container">
                <div className="section5Grid">
                  {/* Self Ligating Brackets */}
                  <div className="section5Card">
                    <div className="section5ImageContainer">
                      <img className='section5DeskImg1'
                        src='./images/section5DeskImg1.png'
                        alt="Self Ligating Brackets illustration"
                      />
                      <img className='section5MobImg1'
                        src='./images/section5MobImg1.png'
                        alt="Self Ligating Brackets illustration"
                      />
                    </div>
                    <div className="section5Content">
                      <svg xmlns="http://www.w3.org/2000/svg" width="211" height="30" viewBox="0 0 211 30" fill="none">
                        <path d="M109.137 0.221344V26.2185" stroke="#7D66AA" stroke-miterlimit="10" />
                        <path d="M97.5283 4.63541H99.0542V4.90819H98.4547V6.43438H98.1278V4.90819H97.5283V4.63541ZM99.3269 4.63541H99.8173L100.253 5.99794L100.744 4.63541H101.234V6.43438H100.907V5.01729L100.471 6.43438H100.144L99.7085 5.01729V6.43438H99.3812V4.63541H99.3269Z" fill="#7D66AA" />
                        <path d="M34.7411 7.63325C32.561 7.63325 31.2531 8.39656 30.0541 9.97709L29.8904 10.1946C29.8904 10.1946 29.8907 10.2493 29.8362 10.3038L29.7271 10.4674V10.3038V2.01948C29.7271 1.74698 29.5089 1.52916 29.2364 1.52916H25.803C25.5305 1.52916 25.3125 1.74698 25.3125 2.01948V24.4193C25.3125 24.6919 25.5305 24.9103 25.803 24.9103H29.2364C29.5089 24.9103 29.7271 24.6919 29.7271 24.4193V15.3726C29.7271 13.0836 31.1441 11.5026 33.1607 11.5026C35.1772 11.5026 36.1036 12.7565 36.1036 14.6096V24.4193C36.1036 24.6919 36.3218 24.9103 36.5943 24.9103H40.0279C40.3004 24.9103 40.5182 24.6919 40.5182 24.4193V13.9556C40.5182 10.304 38.1746 7.63325 34.6865 7.63325" fill="#7D66AA" />
                        <path d="M43.0815 8.1237H46.5151C46.7876 8.1237 47.0054 8.34218 47.0054 8.61468V24.4195C47.0054 24.692 46.7876 24.9105 46.5151 24.9105H43.0815C42.809 24.9105 42.5908 24.692 42.5908 24.4195V8.61468C42.5908 8.34218 42.809 8.1237 43.0815 8.1237Z" fill="#7D66AA" />
                        <path d="M48.8043 19.0239H51.9109C51.9109 19.0239 52.3467 19.1878 52.4012 19.4058C52.8372 21.0953 54.1454 21.8035 55.9984 21.8035C57.9605 21.8035 59.1051 21.0406 59.1051 19.8415C59.1051 18.261 56.9795 18.0428 54.6905 17.6068C51.6929 17.0073 48.6952 16.1902 48.6952 12.5386C48.6952 8.88701 51.6928 7.14303 55.5623 7.14303C59.7044 7.14303 62.157 9.10459 62.702 12.1021C62.7565 12.4292 62.5387 12.7022 62.2117 12.7022H59.2138C59.2138 12.7022 58.778 12.5383 58.7235 12.2658C58.3965 10.7943 57.3064 10.1947 55.5623 10.1947C53.8183 10.1947 52.674 10.8486 52.674 12.0476C52.674 13.4646 54.9084 13.6281 57.3064 14.1187C60.1405 14.7182 63.2472 15.4817 63.2472 19.4603C63.2472 22.8394 60.3584 24.8559 56.1618 24.8559C51.5292 24.8559 48.8587 22.7304 48.3682 19.5149C48.3682 19.1879 48.5863 18.9148 48.8588 18.9148" fill="#7D66AA" />
                        <path d="M63.8987 8.12369H65.2067C65.4792 8.12369 65.697 7.90587 65.697 7.63336V3.43667C65.697 3.16417 65.9152 2.94635 66.1877 2.94635H69.5122C69.7847 2.94635 70.0028 3.16417 70.0028 3.43667V7.63336C70.0028 7.90587 70.2206 8.12369 70.4931 8.12369H72.3463C72.6188 8.12369 72.8366 8.34217 72.8366 8.61468V10.5221C72.8366 10.7946 72.6188 11.0124 72.3463 11.0124H70.4931C70.2206 11.0124 70.0028 11.2302 70.0028 11.5027V19.8961C70.0028 21.1496 70.7113 21.5853 71.6923 21.5853C71.9648 21.5853 72.2374 21.5853 72.4554 21.5853C72.7279 21.5853 73.0003 21.8038 73.0003 22.0763V24.3103C73.0003 24.5829 72.7822 24.8013 72.5097 24.8013C72.0191 24.8013 71.2562 24.8013 70.2207 24.8013C68.0407 24.8013 65.6428 23.9294 65.6428 20.7683V11.3936C65.6428 11.1211 65.4246 10.9033 65.1521 10.9033H63.8442C63.5717 10.9033 63.3535 10.6855 63.3535 10.413V8.50557C63.3535 8.23306 63.5717 8.01458 63.8442 8.01458" fill="#7D66AA" />
                        <path d="M75.7817 1.47467H79.2153C79.4878 1.47467 79.7056 1.69249 79.7056 1.96499V24.3649C79.7056 24.6374 79.4878 24.8558 79.2153 24.8558H75.7817C75.5092 24.8558 75.291 24.6374 75.291 24.3649V1.96499C75.291 1.69249 75.5092 1.47467 75.7817 1.47467Z" fill="#7D66AA" />
                        <path d="M82.8658 19.4058H86.0816C86.0816 19.4058 86.5174 19.5144 86.6264 19.7324C87.1714 20.8225 88.1525 21.4769 89.733 21.4769C91.3136 21.4769 92.5127 20.8224 93.2212 19.6779C93.3302 19.5144 93.548 19.4058 93.7115 19.4058H96.9818C97.4178 19.4058 97.6902 19.8413 97.5267 20.2773C96.2186 23.0569 93.5481 24.9105 89.6785 24.9105C85.8089 24.9105 83.1929 22.8394 82.2664 20.1689C82.1574 19.7874 82.4298 19.3512 82.8113 19.3512" fill="#7D66AA" />
                        <path d="M92.8939 14.1732H86.6262C86.2992 14.1732 86.0265 13.8462 86.1355 13.5192C86.626 11.7207 87.7706 10.5766 89.8961 10.5766C91.7491 10.5766 93.0573 11.7752 93.3843 13.5738C93.4388 13.9008 93.2209 14.1732 92.8939 14.1732ZM89.8416 7.14303C84.9365 7.14303 81.5576 11.0126 81.5576 16.0267C81.5576 16.7352 82.157 17.2801 82.811 17.2801H97.5809C97.8535 17.2801 98.1258 17.0623 98.0713 16.7353C97.9078 11.0127 95.0194 7.14303 89.7873 7.14303" fill="#7D66AA" />
                        <path d="M23.2419 8.1237H19.9718C19.9718 8.1237 19.5358 8.28757 19.4813 8.50558L16.6473 19.2421L13.7588 8.50558C13.7588 8.50558 13.4863 8.1237 13.2683 8.1237H10.2706C10.2706 8.1237 9.83465 8.28757 9.78015 8.50558L7.0551 19.2421L4.33004 8.50558C4.33004 8.50558 4.05756 8.1237 3.83955 8.1237H0.514902C0.187896 8.1237 -0.0845898 8.45068 0.0244123 8.77768L4.65704 24.5831C4.65704 24.5831 4.92952 24.965 5.14753 24.965H8.41762C8.41762 24.965 8.85361 24.8011 8.90811 24.5831L11.0881 16.6807C11.4151 15.4817 11.7967 14.1191 11.8512 13.8466V13.792V13.6829L11.9602 14.0102C12.0692 14.4462 12.3962 15.6998 12.6687 16.7353L14.7943 24.6377C14.7943 24.6377 15.0668 25.0189 15.2848 25.0189H18.5549C18.5549 25.0189 18.9909 24.8557 19.0454 24.6377L23.7324 8.83224C23.8414 8.50523 23.5689 8.17825 23.2419 8.17825" fill="#7D66AA" />
                        <path d="M43.1894 1.47467H46.4597C46.7867 1.47467 47.0046 1.74704 47.0046 2.01955V4.85371C47.0046 5.18072 46.7322 5.39859 46.4597 5.39859H43.1894C42.8624 5.39859 42.6445 5.12622 42.6445 4.85371V2.01955C42.6445 1.69254 42.9169 1.47467 43.1894 1.47467Z" fill="#7D66AA" />
                        <path d="M119.539 23.0577V21.0913H124.694C125.67 21.0913 126.429 20.8275 126.973 20.2999C127.532 19.7724 127.812 19.0529 127.812 18.1417C127.812 17.1825 127.516 16.4151 126.925 15.8396C126.349 15.264 125.558 14.9763 124.551 14.9763H119.539V13.0578H124.311C125.286 13.0578 126.037 12.826 126.565 12.3624C127.108 11.8828 127.38 11.2033 127.38 10.324C127.38 9.49272 127.124 8.86124 126.613 8.42959C126.117 7.98195 125.382 7.75814 124.407 7.75814H119.539V5.79174H124.79C126.357 5.79174 127.604 6.17542 128.531 6.9428C129.459 7.69419 129.922 8.72535 129.922 10.0363C129.922 10.8676 129.73 11.603 129.347 12.2425C128.979 12.866 128.467 13.3536 127.812 13.7053C127.156 14.041 126.413 14.2089 125.582 14.2089L125.702 13.7053C126.597 13.7053 127.396 13.9131 128.1 14.3288C128.803 14.7285 129.363 15.28 129.778 15.9834C130.194 16.6869 130.402 17.5022 130.402 18.4294C130.402 19.3407 130.178 20.148 129.73 20.8515C129.299 21.5549 128.683 22.0985 127.884 22.4821C127.084 22.8658 126.157 23.0577 125.102 23.0577H119.539ZM117.668 23.0577V5.79174H120.21V23.0577H117.668ZM133.03 23.0577V5.79174H139.84C141.087 5.79174 142.151 5.99957 143.03 6.41523C143.909 6.8149 144.589 7.38244 145.068 8.11784C145.548 8.83726 145.788 9.69256 145.788 10.6838C145.788 11.6749 145.548 12.5382 145.068 13.2736C144.589 14.009 143.909 14.5846 143.03 15.0002C142.151 15.4159 141.087 15.6237 139.84 15.6237H134.948V13.5614H139.769C140.92 13.5614 141.791 13.3136 142.382 12.818C142.99 12.3064 143.294 11.603 143.294 10.7077C143.294 9.81246 142.998 9.11703 142.406 8.62143C141.815 8.12584 140.936 7.87804 139.769 7.87804H135.572V23.0577H133.03ZM143.006 23.0577L134.589 14.3528H137.682L146.651 23.0577H143.006ZM147.878 23.0577L154.376 5.79174H156.583L150.372 23.0577H147.878ZM161.235 23.0577L155.024 5.79174H157.35L163.873 23.0577H161.235ZM151.163 16.1753H160.419V18.2856H151.163V16.1753ZM173.02 23.2975C171.821 23.2975 170.71 23.0817 169.687 22.65C168.664 22.2024 167.776 21.5869 167.025 20.8035C166.29 20.0042 165.714 19.0609 165.298 17.9738C164.883 16.8867 164.675 15.6957 164.675 14.4007C164.675 13.1058 164.875 11.9227 165.274 10.8516C165.69 9.7645 166.266 8.82926 167.001 8.0459C167.752 7.24655 168.64 6.63105 169.663 6.1994C170.686 5.76776 171.797 5.55193 172.996 5.55193C174.339 5.55193 175.546 5.82371 176.617 6.36727C177.688 6.89484 178.56 7.64623 179.231 8.62143C179.918 9.59664 180.342 10.7317 180.502 12.0267H178.008C177.8 10.6678 177.249 9.61263 176.353 8.86124C175.474 8.09386 174.363 7.71017 173.02 7.71017C171.885 7.71017 170.878 7.98995 169.999 8.54949C169.135 9.09305 168.464 9.86842 167.984 10.8756C167.505 11.8668 167.265 13.0418 167.265 14.4007C167.265 15.7436 167.505 16.9267 167.984 17.9498C168.48 18.957 169.159 19.7404 170.023 20.2999C170.886 20.8595 171.885 21.1392 173.02 21.1392C174.363 21.1392 175.482 20.7635 176.377 20.0122C177.289 19.2448 177.84 18.1816 178.032 16.8228H180.55C180.374 18.1337 179.942 19.2768 179.255 20.252C178.568 21.2112 177.688 21.9626 176.617 22.5061C175.562 23.0337 174.363 23.2975 173.02 23.2975ZM183.263 23.0577V5.79174H185.805V23.0577H183.263ZM184.51 23.0577V20.9714H195.253V23.0577H184.51ZM184.51 15.1681V13.0818H194.39V15.1681H184.51ZM184.51 7.87804V5.79174H195.038V7.87804H184.51ZM203.807 23.2735C201.729 23.2735 200.066 22.7779 198.819 21.7867C197.572 20.7955 196.845 19.3807 196.637 17.5422H199.107C199.251 18.7412 199.731 19.6525 200.546 20.2759C201.361 20.8994 202.464 21.2112 203.855 21.2112C205.022 21.2112 205.902 20.9954 206.493 20.5637C207.101 20.1321 207.404 19.5166 207.404 18.7172C207.404 17.9978 207.205 17.4303 206.805 17.0146C206.405 16.5829 205.774 16.2312 204.91 15.9595L201.913 15.0002C200.378 14.5046 199.251 13.8811 198.532 13.1298C197.812 12.3784 197.452 11.4271 197.452 10.2761C197.452 9.30088 197.692 8.46156 198.172 7.75814C198.667 7.05471 199.355 6.51115 200.234 6.12746C201.129 5.72779 202.169 5.52795 203.352 5.52795C205.174 5.52795 206.629 5.99157 207.716 6.91882C208.819 7.83008 209.451 9.10104 209.611 10.7317H207.141C206.949 9.6446 206.533 8.85324 205.894 8.35765C205.254 7.84606 204.375 7.59027 203.256 7.59027C202.201 7.59027 201.377 7.7981 200.786 8.21376C200.194 8.62943 199.898 9.21295 199.898 9.96434C199.898 10.5718 200.09 11.0834 200.474 11.4991C200.874 11.8988 201.529 12.2425 202.44 12.5302L205.582 13.5374C207.037 14.0011 208.108 14.6325 208.795 15.4319C209.499 16.2312 209.85 17.2384 209.85 18.4534C209.85 19.9882 209.323 21.1792 208.268 22.0265C207.213 22.8578 205.726 23.2735 203.807 23.2735Z" fill="#7D66AA" />
                      </svg>
                      <h2>Self Ligating Brackets</h2>
                      <p>
                        The Whistle Braces System uses Self-Ligating brackets to hold the
                        arch wire securely while allowing free movement, aligning your teeth
                        faster. This advanced design reduces friction and removes the need
                        for elastic ties improving oral hygiene.
                      </p>
                    </div>
                  </div>

                  {/* Traditional Brackets */}
                  <div className="section5Card">
                    <div className="section5ImageContainer">
                      <img className='section5DeskImg2'
                        src='./images/section5DeskImg2.png'
                        alt="Self Ligating Brackets illustration"
                      />
                      <img className='section5MobImg2'
                        src='./images/section5MobImg2.png'
                        alt="Self Ligating Brackets illustration"
                      />
                    </div>
                    <div className="section5Content">
                      <h2>Traditional Brackets</h2>
                      <p>
                        Traditional braces rely on elastic ties to hold archwires in place, but
                        these ties create friction that can slow down your treatment. They
                        also tend to trap harmful bacteria, making it harder to maintain good
                        oral hygiene.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </section>



            {/* Section 6 */}

            <section className="section6Container container">
              {/* Left Content */}
              <div className="section6Content">
                <p className="section6Subheading">Precision Fit Braces Positioner</p>
                <h2 className="section6Heading">
                  Optimal Treatment Starts with Perfect Placement
                </h2>
                <p className="section6Description">
                  Whistle Braces use Precision Fit Brackets Positioner and Indirect
                  Bonding for accurate bracket placement, ensuring faster, more
                  predictable results with fewer adjustments.
                </p>
              </div>

              {/* Image */}
              <div className="section6ImageContainer">
                <img
                  src='./images/section6MnImg.png'
                  alt="Braces Positioner"
                  className="section6Image"
                />
              </div>

              {/* Features */}
              <div className="section6Features">
                <div className="section6Feature">
                  <div className="section6FeatureInfo">
                    <img
                      src='./images/section6FrImg1.png'
                      alt="Perfect Alignment"
                      className="section6FeatureIcon"
                    />
                    <h3 className="section6FeatureHeading">Perfect Alignment</h3>
                    <p className="section6FeatureDescription">
                      Brackets are pre-placed for the accuracy.
                    </p>
                  </div>
                  <div className="section6Vector">
                    <img src='./images/section6Vector.png' alt="vector" />
                  </div>
                </div>
                <div className="section6Feature">
                  <div className="section6FeatureInfo">
                    <img
                      src='./images/section6FrImg2.png'
                      alt="Improved Comfort"
                      className="section6FeatureIcon"
                    />
                    <h3 className="section6FeatureHeading">Improved Comfort</h3>
                    <p className="section6FeatureDescription">
                      Fewer adjustments mean less disruptions to your daily routine.
                    </p>
                  </div>
                  <div className="section6Vector">
                    <img src='./images/section6Vector.png' alt="vector" />
                  </div>
                </div>
                <div className="section6Feature">
                  <div className="section6FeatureInfo">
                    <img
                      src='./images/section6FrImg3.png'
                      alt="Faster Results"
                      className="section6FeatureIcon"
                    />
                    <h3 className="section6FeatureHeading">Faster Results</h3>
                    <p className="section6FeatureDescription">
                      Efficient placement accelerates treatment time.
                    </p>
                  </div>
                  <div className="section6Vector">
                    <img src='./images/section6Vector.png' alt="vector" />
                  </div>
                </div>
              </div>
            </section>

            {/* section 7 */}

            <section className="section7Container container">
              <div className="indirectBonding">
                <div className="textContent">
                  <h2>What is Indirect Bonding for Braces?</h2>
                  <p>
                    Indirect bonding is a modern orthodontic technique that simplifies
                    the placement of braces and brings precision in bracket placement
                    for optimal results for your treatment.
                  </p>
                  <p>
                    Combined with Self-Ligating technology, it ensures faster alignment,
                    greater comfort, and improved oral hygiene while reducing procedure
                    time.
                  </p>
                </div>
                <div className="imageContainer">
                  <img
                    src='./images/section7Img.png'
                    alt="Patient and orthodontist"
                  />
                </div>
              </div>

              <div className="whistleBraces">
                <div className="whistleLogo">
                  <svg xmlns="http://www.w3.org/2000/svg" width="274" height="74" viewBox="0 0 274 74" fill="none">
                    <path d="M0 42.3735H273.979" stroke="#8A61CF" stroke-width="1.58614" stroke-miterlimit="10" />
                    <path d="M141.641 0.975098V34.7592" stroke="#8A61CF" stroke-width="1.58614" stroke-miterlimit="10" />
                    <path d="M126.627 6.73828H128.636V7.1081H127.843V9.0643H127.42V7.1081H126.627V6.73828ZM128.953 6.73828H129.588L130.169 8.53572L130.751 6.73828H131.385V9.0643H130.962V7.26686L130.381 9.0643H129.958L129.376 7.26686V9.0643H128.953V6.73828Z" fill="#8A61CF" />
                    <path d="M45.0994 10.6505C42.2972 10.6505 40.5523 11.6549 39.019 13.7168L38.8077 13.9815C38.8077 13.9815 38.7547 14.0873 38.7018 14.0873L38.5963 14.2461V14.0873V3.30137C38.5963 2.93127 38.279 2.61401 37.9089 2.61401H33.4676C33.0975 2.61401 32.7803 2.93127 32.7803 3.30137V32.3805C32.7803 32.7506 33.0975 33.0679 33.4676 33.0679H37.9089C38.279 33.0679 38.5963 32.7506 38.5963 32.3805V20.6433C38.5963 17.6825 40.4466 15.6201 43.0373 15.6201C45.628 15.6201 46.8442 17.2592 46.8442 19.6384V32.3805C46.8442 32.7506 47.1614 33.0679 47.5315 33.0679H51.9725C52.3426 33.0679 52.6599 32.7506 52.6599 32.3805V18.7929C52.6599 14.0345 49.6463 10.5976 45.0994 10.5976" fill="#8A61CF" />
                    <path d="M55.9374 11.2324H60.3787C60.7488 11.2324 61.066 11.5497 61.066 11.9198V32.4338C61.066 32.8039 60.7488 33.1212 60.3787 33.1212H55.9374C55.5673 33.1212 55.25 32.8039 55.25 32.4338V11.9198C55.25 11.5497 55.5673 11.2324 55.9374 11.2324Z" fill="#8A61CF" />
                    <path d="M63.3943 25.3486H67.4652C67.7824 25.3486 68.0467 25.5599 68.0996 25.8243C68.6283 27.992 70.3731 28.9435 72.7523 28.9435C75.2901 28.9435 76.7705 27.9391 76.7705 26.4587C76.7705 24.3967 74.0214 24.185 71.0078 23.5505C67.0953 22.8103 63.2355 21.7 63.2355 16.9416C63.2355 12.1832 67.148 9.96289 72.1178 9.96289C77.5107 9.96289 80.6301 12.5006 81.3703 16.413C81.4232 16.836 81.106 17.2062 80.7359 17.2062H76.8235C76.5062 17.2062 76.2419 16.9949 76.189 16.6776C75.7661 14.7214 74.3384 14.0341 72.0649 14.0341C69.7915 14.0341 68.3113 14.8798 68.3113 16.4659C68.3113 18.3164 71.2189 18.528 74.3383 19.1624C77.9865 19.9026 82.0577 20.9603 82.0577 26.0359C82.0577 30.4243 78.3039 33.0676 72.8581 33.0676C66.8837 33.0676 63.3943 30.3186 62.7069 26.1418C62.6541 25.7188 62.9713 25.3486 63.3943 25.3486Z" fill="#8A61CF" />
                    <path d="M82.9547 11.232H84.6467C85.0168 11.232 85.334 10.9147 85.334 10.5446V5.09873C85.334 4.72863 85.6513 4.41138 86.0214 4.41138H90.3568C90.7269 4.41138 91.0442 4.72863 91.0442 5.09873V10.5446C91.0442 10.9147 91.3614 11.232 91.7315 11.232H94.1634C94.5335 11.232 94.8508 11.5492 94.8508 11.9193V14.4041C94.8508 14.7742 94.5335 15.0915 94.1634 15.0915H91.7315C91.3614 15.0915 91.0442 15.4087 91.0442 15.7788V26.6706C91.0442 28.3096 91.9429 28.8379 93.2118 28.8379C93.529 28.8379 93.8991 28.8379 94.2163 28.8379C94.5864 28.8379 94.9037 29.1551 94.9037 29.5252V32.4334C94.9037 32.8035 94.6394 33.0679 94.2693 33.1207C93.6877 33.1207 92.6303 33.1737 91.3085 33.1737C88.5063 33.1737 85.3869 32.0634 85.3869 27.9395V15.7788C85.3869 15.4087 85.0697 15.0915 84.6996 15.0915H83.0077C82.6376 15.0915 82.3203 14.7742 82.3203 14.4041V11.9193C82.3203 11.5492 82.6376 11.232 83.0077 11.232" fill="#8A61CF" />
                    <path d="M98.3397 2.61401H102.781C103.151 2.61401 103.468 2.93127 103.468 3.30137V32.3805C103.468 32.7506 103.151 33.0679 102.781 33.0679H98.3397C97.9696 33.0679 97.6523 32.7506 97.6523 32.3805V3.30137C97.6523 2.93127 97.9696 2.61401 98.3397 2.61401Z" fill="#8A61CF" />
                    <path d="M107.541 25.9304H111.718C112.035 25.9304 112.299 26.0887 112.405 26.3531C113.092 27.7806 114.361 28.6268 116.423 28.6268C118.485 28.6268 120.018 27.7806 120.97 26.3002C121.129 26.0887 121.34 25.9304 121.657 25.9304H125.887C126.469 25.9304 126.839 26.5117 126.574 27.0405C124.882 30.6886 121.393 33.0678 116.423 33.0678C111.453 33.0678 108.017 30.3712 106.853 26.9346C106.695 26.4059 107.065 25.8774 107.594 25.8774" fill="#8A61CF" />
                    <path d="M120.601 19.1099H112.511C112.088 19.1099 111.771 18.6868 111.877 18.2638C112.511 15.8846 113.992 14.4572 116.741 14.4572C119.12 14.4572 120.812 15.9904 121.288 18.3167C121.394 18.7397 121.076 19.1099 120.653 19.1099M116.635 9.96332C110.238 9.96332 105.85 14.9863 105.85 21.4366C105.85 22.3883 106.59 23.0753 107.489 23.0753H126.681C127.051 23.0753 127.368 22.758 127.368 22.3879C127.157 14.986 123.403 9.9104 116.635 9.9104" fill="#8A61CF" />
                    <path d="M30.1888 11.2319H25.9592C25.6419 11.2319 25.3776 11.4432 25.3247 11.7075L21.6766 25.6127L17.9226 11.7075C17.8169 11.4432 17.5526 11.2319 17.2882 11.2319H13.3758C13.0586 11.2319 12.7942 11.4432 12.7414 11.7075L9.19907 25.6127L5.65647 11.7075C5.6036 11.3903 5.33927 11.2319 5.02204 11.2319H0.686562C0.263592 11.2319 -0.106481 11.655 0.052133 12.078L6.02661 32.5921C6.13235 32.8564 6.39668 33.0677 6.66103 33.0677H10.8907C11.2079 33.0677 11.4725 32.8564 11.5254 32.5921L14.3803 22.3347C14.8033 20.8014 15.2792 19.0041 15.3849 18.634V18.5281V18.3694L15.5434 18.7398C15.702 19.3214 16.0723 20.9071 16.4424 22.2818L19.1915 32.5391C19.2444 32.8564 19.5087 33.0148 19.8259 33.0148H24.1085C24.4257 33.0148 24.6903 32.8035 24.7432 32.5391L30.8761 12.0251C30.9819 11.6021 30.6647 11.179 30.2417 11.179" fill="#8A61CF" />
                    <path d="M56.045 2.61401H60.2746C60.6976 2.61401 61.0149 2.93132 61.0149 3.35429V7.00209C61.0149 7.42506 60.6976 7.74237 60.2746 7.74237H56.045C55.622 7.74237 55.3047 7.42506 55.3047 7.00209V3.35429C55.3047 2.93132 55.622 2.61401 56.045 2.61401Z" fill="#8A61CF" />
                    <path d="M155.198 30.8167V28.2674H161.882C163.146 28.2674 164.131 27.9254 164.835 27.2415C165.561 26.5576 165.924 25.6249 165.924 24.4436C165.924 23.2 165.54 22.2052 164.773 21.4591C164.027 20.713 163.001 20.3399 161.696 20.3399H155.198V17.8528H161.385C162.649 17.8528 163.623 17.5523 164.307 16.9513C165.012 16.3295 165.364 15.4487 165.364 14.3088C165.364 13.231 165.032 12.4124 164.369 11.8528C163.727 11.2725 162.773 10.9823 161.509 10.9823H155.198V8.43309H162.006C164.038 8.43309 165.654 8.9305 166.856 9.92533C168.058 10.8994 168.659 12.2362 168.659 13.9357C168.659 15.0134 168.411 15.9668 167.913 16.7958C167.436 17.6041 166.773 18.2363 165.924 18.6922C165.074 19.1275 164.11 19.3451 163.032 19.3451L163.188 18.6922C164.348 18.6922 165.385 18.9617 166.297 19.5005C167.209 20.0187 167.934 20.7337 168.473 21.6456C169.012 22.5575 169.281 23.6145 169.281 24.8166C169.281 25.998 168.991 27.0446 168.411 27.9565C167.851 28.8685 167.053 29.5731 166.017 30.0705C164.981 30.5679 163.778 30.8167 162.411 30.8167H155.198ZM152.773 30.8167V8.43309H156.069V30.8167H152.773ZM172.688 30.8167V8.43309H181.517C183.134 8.43309 184.512 8.70252 185.652 9.24139C186.792 9.75952 187.673 10.4953 188.295 11.4487C188.916 12.3813 189.227 13.4901 189.227 14.7751C189.227 16.0601 188.916 17.1793 188.295 18.1326C187.673 19.086 186.792 19.8321 185.652 20.371C184.512 20.9099 183.134 21.1793 181.517 21.1793H175.175V18.5057H181.424C182.916 18.5057 184.046 18.1844 184.813 17.542C185.6 16.8787 185.994 15.9668 185.994 14.8062C185.994 13.6456 185.611 12.744 184.844 12.1015C184.077 11.459 182.937 11.1378 181.424 11.1378H175.984V30.8167H172.688ZM185.621 30.8167L174.709 19.5316H178.72L190.347 30.8167H185.621ZM191.937 30.8167L200.362 8.43309H203.222L195.17 30.8167H191.937ZM209.253 30.8167L201.201 8.43309H204.217L212.673 30.8167H209.253ZM196.196 21.8943H208.196V24.6301H196.196V21.8943ZM224.531 31.1275C222.977 31.1275 221.537 30.8477 220.21 30.2881C218.884 29.7078 217.734 28.9099 216.759 27.8944C215.806 26.8581 215.06 25.6353 214.521 24.2259C213.982 22.8166 213.713 21.2725 213.713 19.5938C213.713 17.915 213.972 16.3813 214.49 14.9927C215.029 13.5834 215.775 12.3709 216.728 11.3554C217.702 10.3191 218.853 9.52118 220.179 8.96159C221.506 8.402 222.946 8.12221 224.5 8.12221C226.241 8.12221 227.806 8.47454 229.195 9.17921C230.583 9.86315 231.713 10.8373 232.583 12.1015C233.475 13.3658 234.024 14.8373 234.231 16.516H230.998C230.728 14.7544 230.013 13.3865 228.853 12.4124C227.713 11.4176 226.272 10.9202 224.531 10.9202C223.06 10.9202 221.754 11.2828 220.614 12.0082C219.495 12.7129 218.625 13.7181 218.003 15.0238C217.381 16.3088 217.07 17.8321 217.07 19.5938C217.07 21.3347 217.381 22.8684 218.003 24.1948C218.645 25.5006 219.526 26.5161 220.645 27.2415C221.765 27.9669 223.06 28.3296 224.531 28.3296C226.272 28.3296 227.723 27.8425 228.884 26.8684C230.065 25.8736 230.78 24.4954 231.029 22.7337H234.293C234.065 24.4332 233.506 25.9151 232.614 27.1793C231.723 28.4229 230.583 29.397 229.195 30.1016C227.827 30.7856 226.272 31.1275 224.531 31.1275ZM237.811 30.8167V8.43309H241.106V30.8167H237.811ZM239.427 30.8167V28.112H253.355V30.8167H239.427ZM239.427 20.5886V17.8839H252.236V20.5886H239.427ZM239.427 11.1378V8.43309H253.075V11.1378H239.427ZM264.444 31.0964C261.75 31.0964 259.594 30.454 257.978 29.169C256.361 27.884 255.418 26.0498 255.149 23.6663H258.351C258.537 25.2208 259.159 26.4021 260.216 27.2104C261.273 28.0187 262.703 28.4229 264.506 28.4229C266.019 28.4229 267.159 28.1431 267.926 27.5835C268.713 27.0239 269.107 26.2259 269.107 25.1897C269.107 24.257 268.848 23.5213 268.33 22.9824C267.812 22.4228 266.993 21.9669 265.874 21.6145L261.988 20.371C259.998 19.7285 258.537 18.9202 257.605 17.9461C256.672 16.972 256.206 15.7388 256.206 14.2466C256.206 12.9823 256.516 11.8943 257.138 10.9823C257.781 10.0704 258.672 9.36574 259.812 8.86833C260.972 8.35019 262.32 8.09112 263.853 8.09112C266.216 8.09112 268.102 8.69216 269.511 9.89424C270.941 11.0756 271.76 12.7233 271.967 14.8373H268.765C268.517 13.4279 267.978 12.402 267.149 11.7595C266.32 11.0963 265.18 10.7647 263.729 10.7647C262.361 10.7647 261.294 11.0341 260.527 11.573C259.76 12.1119 259.377 12.8684 259.377 13.8425C259.377 14.63 259.625 15.2932 260.123 15.8321C260.641 16.3502 261.491 16.7958 262.672 17.1689L266.745 18.4746C268.631 19.0756 270.019 19.8943 270.91 20.9306C271.822 21.9669 272.278 23.2726 272.278 24.8477C272.278 26.8374 271.594 28.3814 270.226 29.4799C268.859 30.5576 266.931 31.0964 264.444 31.0964Z" fill="#8A61CF" />
                    <path d="M29.9107 67.1226V50.5633H37.7763C39.003 50.5633 40.0532 50.778 40.9272 51.2073C41.8165 51.6366 42.4988 52.2346 42.9741 53.0012C43.4648 53.7678 43.7101 54.6648 43.7101 55.6921C43.7101 56.7194 43.4648 57.624 42.9741 58.4059C42.4835 59.1879 41.7935 59.8012 40.9042 60.2459C40.0302 60.6752 38.9876 60.8898 37.7763 60.8898H32.7166V58.176H37.5923C38.405 58.176 39.0336 57.9536 39.4783 57.509C39.9382 57.049 40.1682 56.451 40.1682 55.7151C40.1682 54.9791 39.9382 54.3888 39.4783 53.9441C39.0336 53.4995 38.405 53.2772 37.5923 53.2772H33.4525V67.1226H29.9107ZM45.5931 67.1226V55.3931H48.974V58.153H49.043V67.1226H45.5931ZM49.043 61.0048L48.744 58.222C49.02 57.2253 49.4723 56.4664 50.1009 55.9451C50.7296 55.4237 51.5115 55.1631 52.4468 55.1631C52.7381 55.1631 52.9528 55.1938 53.0908 55.2551V58.4749C53.0141 58.4443 52.9068 58.4289 52.7688 58.4289C52.6308 58.4136 52.4621 58.4059 52.2628 58.4059C51.1589 58.4059 50.3462 58.6053 49.8249 59.0039C49.3036 59.3872 49.043 60.0542 49.043 61.0048ZM60.0968 67.3525C58.7936 67.3525 57.659 67.0996 56.693 66.5936C55.727 66.0723 54.9757 65.3516 54.4391 64.4317C53.9178 63.5117 53.6571 62.4538 53.6571 61.2578C53.6571 60.0465 53.9178 58.9886 54.4391 58.084C54.9757 57.164 55.7194 56.451 56.67 55.9451C57.6206 55.4237 58.7246 55.1631 59.9819 55.1631C61.1931 55.1631 62.2434 55.4084 63.1327 55.8991C64.022 56.3897 64.712 57.072 65.2026 57.946C65.6933 58.8199 65.9386 59.8472 65.9386 61.0278C65.9386 61.2732 65.9309 61.5031 65.9156 61.7178C65.9003 61.9171 65.8773 62.1088 65.8466 62.2928H55.681V60.0159H63.0637L62.4657 60.4299C62.4657 59.4792 62.2358 58.7816 61.7758 58.3369C61.3311 57.877 60.7178 57.647 59.9359 57.647C59.0312 57.647 58.3259 57.9536 57.8199 58.5669C57.3293 59.1802 57.084 60.1002 57.084 61.3268C57.084 62.5228 57.3293 63.4121 57.8199 63.9947C58.3259 64.5773 59.0772 64.8687 60.0738 64.8687C60.6258 64.8687 61.1011 64.7767 61.4998 64.5927C61.8984 64.4087 62.1974 64.1097 62.3967 63.6957H65.6396C65.2563 64.8303 64.597 65.7273 63.6617 66.3866C62.7417 67.0306 61.5535 67.3525 60.0968 67.3525ZM73.3209 67.3525C72.0943 67.3525 71.0133 67.0919 70.078 66.5706C69.1428 66.0493 68.4068 65.3286 67.8701 64.4087C67.3488 63.4887 67.0882 62.4384 67.0882 61.2578C67.0882 60.0772 67.3488 59.0269 67.8701 58.107C68.4068 57.187 69.1428 56.4664 70.078 55.9451C71.0133 55.4237 72.0943 55.1631 73.3209 55.1631C74.3482 55.1631 75.2682 55.3547 76.0808 55.7381C76.9087 56.106 77.5834 56.6197 78.1047 57.279C78.6413 57.9383 78.9863 58.7126 79.1396 59.6019H75.8048C75.6361 59.0346 75.3295 58.6053 74.8848 58.3139C74.4555 58.0226 73.9495 57.877 73.3669 57.877C72.8149 57.877 72.3319 58.015 71.918 58.291C71.5193 58.5669 71.2127 58.9579 70.998 59.4639C70.7833 59.9699 70.676 60.5678 70.676 61.2578C70.676 61.9478 70.7833 62.5458 70.998 63.0517C71.2127 63.5577 71.5193 63.9487 71.918 64.2247C72.3319 64.5007 72.8149 64.6387 73.3669 64.6387C73.9495 64.6387 74.4555 64.493 74.8848 64.2017C75.3295 63.9104 75.6361 63.4811 75.8048 62.9137H79.1396C78.9863 63.803 78.6413 64.5773 78.1047 65.2366C77.5834 65.8959 76.9087 66.4173 76.0808 66.8006C75.2682 67.1686 74.3482 67.3525 73.3209 67.3525ZM80.698 67.1226V55.3931H84.1479V67.1226H80.698ZM80.583 53.8291V50.1033H84.2628V53.8291H80.583ZM91.5674 67.3525C89.8501 67.3525 88.4855 67.0076 87.4735 66.3176C86.4616 65.6276 85.9096 64.677 85.8176 63.4657H88.8995C88.9761 63.987 89.2368 64.3857 89.6814 64.6617C90.1414 64.9223 90.7701 65.0527 91.5674 65.0527C92.288 65.0527 92.8093 64.953 93.1313 64.7537C93.4686 64.539 93.6373 64.24 93.6373 63.8567C93.6373 63.5654 93.5376 63.3431 93.3383 63.1897C93.1543 63.0211 92.8093 62.8831 92.3033 62.7758L90.4174 62.3848C89.0221 62.0934 87.9949 61.6565 87.3355 61.0738C86.6762 60.4759 86.3466 59.7092 86.3466 58.7739C86.3466 57.6393 86.7836 56.7577 87.6575 56.129C88.5315 55.4851 89.7504 55.1631 91.3144 55.1631C92.863 55.1631 94.0972 55.4774 95.0172 56.106C95.9372 56.7194 96.4431 57.578 96.5351 58.6819H93.4533C93.3919 58.2833 93.1773 57.9843 92.8093 57.785C92.4413 57.5703 91.92 57.463 91.2454 57.463C90.6321 57.463 90.1721 57.555 89.8654 57.739C89.5741 57.9076 89.4285 58.153 89.4285 58.4749C89.4285 58.7509 89.5511 58.9733 89.7964 59.1419C90.0418 59.2952 90.4481 59.4332 91.0154 59.5559L93.1313 59.9929C94.3119 60.2382 95.2012 60.6982 95.7992 61.3728C96.4125 62.0321 96.7191 62.8141 96.7191 63.7187C96.7191 64.8687 96.2668 65.7656 95.3622 66.4096C94.4729 67.0382 93.208 67.3525 91.5674 67.3525ZM98.4189 67.1226V55.3931H101.869V67.1226H98.4189ZM98.3039 53.8291V50.1033H101.984V53.8291H98.3039ZM110.139 67.3525C108.851 67.3525 107.716 67.0996 106.735 66.5936C105.769 66.0723 105.01 65.3516 104.458 64.4317C103.921 63.4964 103.653 62.4231 103.653 61.2118C103.653 60.0005 103.921 58.9426 104.458 58.038C105.01 57.1333 105.769 56.428 106.735 55.9221C107.716 55.4161 108.851 55.1631 110.139 55.1631C111.442 55.1631 112.577 55.4161 113.543 55.9221C114.524 56.428 115.283 57.1333 115.819 58.038C116.356 58.9426 116.624 60.0005 116.624 61.2118C116.624 62.4231 116.348 63.4964 115.796 64.4317C115.26 65.3516 114.501 66.0723 113.52 66.5936C112.554 67.0996 111.427 67.3525 110.139 67.3525ZM110.139 64.6387C110.675 64.6387 111.158 64.5007 111.588 64.2247C112.032 63.9487 112.385 63.5577 112.646 63.0517C112.906 62.5304 113.037 61.9095 113.037 61.1888C113.037 60.1309 112.753 59.3182 112.186 58.7509C111.634 58.1683 110.951 57.877 110.139 57.877C109.326 57.877 108.636 58.1683 108.069 58.7509C107.517 59.3336 107.241 60.1462 107.241 61.1888C107.241 61.9095 107.371 62.5304 107.632 63.0517C107.892 63.5577 108.237 63.9487 108.667 64.2247C109.111 64.5007 109.602 64.6387 110.139 64.6387ZM118.453 67.1226V55.3931H121.834V58.153H121.903V67.1226H118.453ZM126.618 67.1226V59.8549C126.618 59.2109 126.449 58.7279 126.112 58.4059C125.79 58.084 125.315 57.923 124.686 57.923C124.149 57.923 123.666 58.0456 123.237 58.291C122.823 58.5363 122.493 58.8736 122.248 59.3029C122.018 59.7322 121.903 60.2382 121.903 60.8208L121.604 57.992C121.987 57.1333 122.547 56.451 123.283 55.9451C124.034 55.4237 124.954 55.1631 126.043 55.1631C127.346 55.1631 128.343 55.5311 129.033 56.267C129.723 56.9877 130.068 57.9613 130.068 59.1879V67.1226H126.618ZM132.463 67.1226V50.5633H136.005V67.1226H132.463ZM134.119 60.7058V57.992H143.617V60.7058H134.119ZM134.119 53.2772V50.5633H144.146V53.2772H134.119ZM146.124 67.1226V55.3931H149.574V67.1226H146.124ZM146.009 53.8291V50.1033H149.689V53.8291H146.009ZM157.709 67.3755C156.206 67.3755 155.087 67.0152 154.351 66.2946C153.63 65.5586 153.27 64.447 153.27 62.9597V52.7712L156.72 51.4833V63.0747C156.72 63.596 156.866 63.987 157.157 64.2477C157.448 64.5083 157.9 64.6387 158.514 64.6387C158.744 64.6387 158.958 64.6157 159.158 64.5697C159.357 64.5237 159.556 64.47 159.756 64.4087V67.0306C159.556 67.1379 159.273 67.2222 158.905 67.2836C158.552 67.3449 158.153 67.3755 157.709 67.3755ZM151.085 58.015V55.3931H159.756V58.015H151.085ZM172.781 67.3295C170.634 67.3295 168.917 66.8542 167.629 65.9036C166.341 64.9377 165.59 63.5807 165.375 61.8328H168.779C168.886 62.7221 169.316 63.4274 170.067 63.9487C170.818 64.4547 171.776 64.7077 172.942 64.7077C173.892 64.7077 174.621 64.539 175.127 64.2017C175.648 63.8644 175.909 63.4121 175.909 62.8447C175.909 62.3081 175.755 61.8788 175.449 61.5568C175.142 61.2195 174.613 60.9512 173.862 60.7518L170.78 59.9009C169.201 59.4562 168.043 58.8506 167.307 58.084C166.586 57.302 166.226 56.3284 166.226 55.1631C166.226 54.1665 166.479 53.3078 166.985 52.5872C167.506 51.8512 168.235 51.2916 169.17 50.9083C170.105 50.5096 171.201 50.3103 172.459 50.3103C174.391 50.3103 175.932 50.7703 177.082 51.6902C178.231 52.5949 178.883 53.7985 179.036 55.3011H175.633C175.479 54.4885 175.104 53.8905 174.506 53.5072C173.923 53.1238 173.172 52.9322 172.252 52.9322C171.454 52.9322 170.818 53.0855 170.343 53.3922C169.868 53.6988 169.63 54.1128 169.63 54.6341C169.63 55.0328 169.76 55.4007 170.021 55.7381C170.281 56.06 170.826 56.336 171.654 56.566L174.736 57.417C176.361 57.8616 177.526 58.4749 178.231 59.2569C178.952 60.0235 179.312 60.9972 179.312 62.1778C179.312 63.8337 178.737 65.1063 177.587 65.9956C176.438 66.8849 174.835 67.3295 172.781 67.3295ZM181.804 71.8373L185.047 64.6617L185.645 63.6727L188.681 55.3931H192.361L185.254 71.8373H181.804ZM184.288 66.8926L179.78 55.3931H183.506L187.209 65.8806L184.288 66.8926ZM198.095 67.3525C196.378 67.3525 195.013 67.0076 194.001 66.3176C192.989 65.6276 192.437 64.677 192.345 63.4657H195.427C195.504 63.987 195.764 64.3857 196.209 64.6617C196.669 64.9223 197.298 65.0527 198.095 65.0527C198.815 65.0527 199.337 64.953 199.659 64.7537C199.996 64.539 200.165 64.24 200.165 63.8567C200.165 63.5654 200.065 63.3431 199.866 63.1897C199.682 63.0211 199.337 62.8831 198.831 62.7758L196.945 62.3848C195.55 62.0934 194.522 61.6565 193.863 61.0738C193.204 60.4759 192.874 59.7092 192.874 58.7739C192.874 57.6393 193.311 56.7577 194.185 56.129C195.059 55.4851 196.278 55.1631 197.842 55.1631C199.39 55.1631 200.625 55.4774 201.545 56.106C202.465 56.7194 202.971 57.578 203.063 58.6819H199.981C199.919 58.2833 199.705 57.9843 199.337 57.785C198.969 57.5703 198.448 57.463 197.773 57.463C197.16 57.463 196.7 57.555 196.393 57.739C196.102 57.9076 195.956 58.153 195.956 58.4749C195.956 58.7509 196.079 58.9733 196.324 59.1419C196.569 59.2952 196.976 59.4332 197.543 59.5559L199.659 59.9929C200.839 60.2382 201.729 60.6982 202.327 61.3728C202.94 62.0321 203.247 62.8141 203.247 63.7187C203.247 64.8687 202.794 65.7656 201.89 66.4096C201 67.0382 199.735 67.3525 198.095 67.3525ZM210.467 67.3755C208.965 67.3755 207.845 67.0152 207.109 66.2946C206.389 65.5586 206.028 64.447 206.028 62.9597V52.7712L209.478 51.4833V63.0747C209.478 63.596 209.624 63.987 209.915 64.2477C210.207 64.5083 210.659 64.6387 211.272 64.6387C211.502 64.6387 211.717 64.6157 211.916 64.5697C212.115 64.5237 212.315 64.47 212.514 64.4087V67.0306C212.315 67.1379 212.031 67.2222 211.663 67.2836C211.311 67.3449 210.912 67.3755 210.467 67.3755ZM203.844 58.015V55.3931H212.514V58.015H203.844ZM219.697 67.3525C218.394 67.3525 217.259 67.0996 216.293 66.5936C215.327 66.0723 214.576 65.3516 214.039 64.4317C213.518 63.5117 213.257 62.4538 213.257 61.2578C213.257 60.0465 213.518 58.9886 214.039 58.084C214.576 57.164 215.32 56.451 216.27 55.9451C217.221 55.4237 218.325 55.1631 219.582 55.1631C220.793 55.1631 221.844 55.4084 222.733 55.8991C223.622 56.3897 224.312 57.072 224.803 57.946C225.294 58.8199 225.539 59.8472 225.539 61.0278C225.539 61.2732 225.531 61.5031 225.516 61.7178C225.501 61.9171 225.478 62.1088 225.447 62.2928H215.281V60.0159H222.664L222.066 60.4299C222.066 59.4792 221.836 58.7816 221.376 58.3369C220.931 57.877 220.318 57.647 219.536 57.647C218.632 57.647 217.926 57.9536 217.42 58.5669C216.93 59.1802 216.684 60.1002 216.684 61.3268C216.684 62.5228 216.93 63.4121 217.42 63.9947C217.926 64.5773 218.678 64.8687 219.674 64.8687C220.226 64.8687 220.701 64.7767 221.1 64.5927C221.499 64.4087 221.798 64.1097 221.997 63.6957H225.24C224.857 64.8303 224.197 65.7273 223.262 66.3866C222.342 67.0306 221.154 67.3525 219.697 67.3525ZM227.384 67.1226V55.3931H230.765V58.153H230.834V67.1226H227.384ZM235.273 67.1226V59.6709C235.273 59.0729 235.112 58.6359 234.79 58.3599C234.483 58.0686 234.046 57.923 233.479 57.923C232.988 57.923 232.536 58.038 232.122 58.268C231.723 58.4826 231.409 58.7969 231.179 59.2109C230.949 59.6096 230.834 60.0849 230.834 60.6368L230.535 57.992C230.918 57.1333 231.47 56.451 232.191 55.9451C232.927 55.4237 233.808 55.1631 234.836 55.1631C236.062 55.1631 237.013 55.5081 237.687 56.198C238.377 56.888 238.722 57.7543 238.722 58.7969V67.1226H235.273ZM243.161 67.1226V59.6709C243.161 59.0729 243 58.6359 242.678 58.3599C242.372 58.0686 241.935 57.923 241.367 57.923C240.877 57.923 240.424 58.038 240.01 58.268C239.612 58.4826 239.297 58.7969 239.067 59.2109C238.837 59.6096 238.722 60.0849 238.722 60.6368L238.193 57.992C238.577 57.1333 239.144 56.451 239.895 55.9451C240.662 55.4237 241.582 55.1631 242.655 55.1631C243.928 55.1631 244.901 55.5234 245.576 56.244C246.266 56.9493 246.611 57.877 246.611 59.0269V67.1226H243.161Z" fill="#8A61CF" />
                  </svg>
                </div>
                <div className="fitInfo">
                  <h3>Find the right fit for you.</h3>
                  <p>
                    Whistle Braces fit your lifestyle with Ceramic Zirconia or Metal
                    options.
                  </p>
                </div>
              </div>
            </section>

            {/* Section 8 */}
            <section className="section8Container container">
              <div className="section8Card">
                <div className="section8ImageDiv section8ImageDiv1">
                  <img className='section8CeramicImage'
                    src='./images/section8Ceramic.png'// Replace with your image URL
                    alt="Ceramic Zirconia Braces"
                  />
                </div>
                <div className="section8Content">
                  <h2>Ceramic Zirconia Braces:<br /> The Discreet Choice</h2>
                  <p>
                    Zirconia Braces offer a tooth-colored, discreet solution that blends
                    seamlessly.
                  </p>
                  <div className="section8Features">
                    <div className="section8Feature">
                      <img src="./images/section8c1Img1.png" alt="images" />
                      <div className="section8FeatureContent">
                        <h4>Stain Resistant</h4>
                        <p>Keep your smile looking fresh.</p>
                      </div>
                    </div>
                    <div className="section8Feature">
                      <img src="./images/section8c1Img2.png" alt="images" />
                      <div className="section8FeatureContent">
                        <h4>Natural Look</h4>
                        <p>Blend seamlessly with your teeth.</p>
                      </div>
                    </div>
                    <div className="section8Feature">
                      <img src="./images/section8c1Img3.png" alt="images" />
                      <div className="section8FeatureContent">
                        <h4>Durable</h4>
                        <p>Strong enough to provide lasting results.</p>
                      </div>
                    </div>
                  </div>

                </div>
              </div>
              <div className="section8Card">
                <div className="section8ImageDiv section8ImageDiv2">
                  <img className='section8MetalImage'
                    src='./images/section8Metal.png' // Replace with your image URL
                    alt="Metal Braces"
                  />
                </div>
                <div className="section8Content">
                  <h2>Metal Braces:<br /> Proven Effectiveness</h2>
                  <p>
                    Metal Braces are a durable, effective choice made from high-grade
                    stainless steel.
                  </p>
                  <div className="section8Features">
                    <div className="section8Feature">
                      <img src="./images/section8c2Img1.png" alt="images" />
                      <div className="section8FeatureContent">
                        <h4>Versatile Design</h4>
                        <p>Suitable for all types of orthodontic needs.</p>
                      </div>
                    </div>
                    <div className="section8Feature">
                      <img src="./images/section8c2Img2.png" alt="images" />
                      <div className="section8FeatureContent">
                        <h4>Proven Effectiveness</h4>
                        <p>Trusted by orthodontists worldwide.</p>
                      </div>
                    </div>
                    <div className="section8Feature">
                      <img src="./images/section8c1Img3.png" alt="images" />
                      <div className="section8FeatureContent">
                        <h4>Durable</h4>
                        <p>Built to last for a confident smile.</p>
                      </div>
                    </div>
                  </div>

                </div>
              </div>
            </section>


            <section id="sec5" className="section sec4">
              <div className="container clearfix">
                <div className="lt title lessmargin">
                  <div className="heading">
                    <svg xmlns="http://www.w3.org/2000/svg" width="178" height="25" viewBox="0 0 178 25" fill="none">
                      <path d="M91.6582 1.1062V22.7705" stroke="#7D66AA" stroke-miterlimit="10" />
                      <path d="M81.9844 4.78442H83.2559V5.01173H82.7564V6.28356H82.4839V5.01173H81.9844V4.78442ZM83.4832 4.78442H83.8918L84.2553 5.91986L84.6639 4.78442H85.0727V6.28356H84.8002V5.10266L84.4368 6.28356H84.1643L83.8012 5.10266V6.28356H83.5284V4.78442H83.4832Z" fill="#7D66AA" />
                      <path d="M29.6618 7.28279C27.8451 7.28279 26.7552 7.91888 25.756 9.23599L25.6196 9.41728C25.6196 9.41728 25.6198 9.46279 25.5744 9.50821L25.4835 9.64459V9.50821V2.60465C25.4835 2.37756 25.3017 2.19604 25.0746 2.19604H22.2134C21.9863 2.19604 21.8047 2.37756 21.8047 2.60465V21.2712C21.8047 21.4983 21.9863 21.6804 22.2134 21.6804H25.0746C25.3017 21.6804 25.4835 21.4983 25.4835 21.2712V13.7323C25.4835 11.8247 26.6644 10.5073 28.3448 10.5073C30.0253 10.5073 30.7973 11.5522 30.7973 13.0964V21.2712C30.7973 21.4983 30.9791 21.6804 31.2062 21.6804H34.0675C34.2946 21.6804 34.4761 21.4983 34.4761 21.2712V12.5514C34.4761 9.50841 32.5231 7.28279 29.6164 7.28279" fill="#7D66AA" />
                      <path d="M36.612 7.69141H39.4733C39.7004 7.69141 39.8819 7.87348 39.8819 8.10056V21.2712C39.8819 21.4983 39.7004 21.6804 39.4733 21.6804H36.612C36.3849 21.6804 36.2031 21.4983 36.2031 21.2712V8.10056C36.2031 7.87348 36.3849 7.69141 36.612 7.69141Z" fill="#7D66AA" />
                      <path d="M41.381 16.775H43.9698C43.9698 16.775 44.333 16.9115 44.3784 17.0932C44.7418 18.5012 45.832 19.0913 47.3761 19.0913C49.0112 19.0913 49.965 18.4555 49.965 17.4564C49.965 16.1393 48.1937 15.9574 46.2862 15.5941C43.7882 15.0945 41.2901 14.4135 41.2901 11.3706C41.2901 8.32759 43.7881 6.87427 47.0127 6.87427C50.4645 6.87427 52.5082 8.5089 52.9624 11.0069C53.0078 11.2794 52.8263 11.5069 52.5538 11.5069H50.0556C50.0556 11.5069 49.6924 11.3703 49.647 11.1433C49.3745 9.91698 48.4661 9.41736 47.0127 9.41736C45.5594 9.41736 44.6057 9.96222 44.6057 10.9614C44.6057 12.1423 46.4678 12.2785 48.4661 12.6873C50.8278 13.1869 53.4168 13.8232 53.4168 17.1387C53.4168 19.9546 51.0094 21.635 47.5123 21.635C43.6518 21.635 41.4263 19.8638 41.0176 17.1841C41.0176 16.9116 41.1994 16.6841 41.4265 16.6841" fill="#7D66AA" />
                      <path d="M53.9602 7.6914H55.0502C55.2773 7.6914 55.4588 7.50989 55.4588 7.2828V3.78556C55.4588 3.55847 55.6406 3.37695 55.8677 3.37695H58.6381C58.8652 3.37695 59.0469 3.55847 59.0469 3.78556V7.2828C59.0469 7.50989 59.2285 7.6914 59.4555 7.6914H60.9999C61.227 7.6914 61.4085 7.87347 61.4085 8.10056V9.69006C61.4085 9.91715 61.227 10.0987 60.9999 10.0987H59.4555C59.2285 10.0987 59.0469 10.2802 59.0469 10.5073V17.5017C59.0469 18.5464 59.6374 18.9094 60.4549 18.9094C60.682 18.9094 60.9091 18.9094 61.0908 18.9094C61.3179 18.9094 61.5449 19.0915 61.5449 19.3186V21.1803C61.5449 21.4074 61.3631 21.5894 61.136 21.5894C60.7272 21.5894 60.0915 21.5894 59.2285 21.5894C57.4118 21.5894 55.4136 20.8628 55.4136 18.2286V10.4163C55.4136 10.1893 55.2318 10.0077 55.0047 10.0077H53.9147C53.6877 10.0077 53.5059 9.82623 53.5059 9.59914V8.00963C53.5059 7.78255 53.6877 7.60048 53.9147 7.60048" fill="#7D66AA" />
                      <path d="M63.862 2.15063H66.7233C66.9504 2.15063 67.1319 2.33215 67.1319 2.55924V21.2258C67.1319 21.4529 66.9504 21.6349 66.7233 21.6349H63.862C63.6349 21.6349 63.4531 21.4529 63.4531 21.2258V2.55924C63.4531 2.33215 63.6349 2.15063 63.862 2.15063Z" fill="#7D66AA" />
                      <path d="M69.7658 17.0931H72.4456C72.4456 17.0931 72.8088 17.1836 72.8996 17.3653C73.3538 18.2736 74.1714 18.819 75.4885 18.819C76.8056 18.819 77.8048 18.2736 78.3953 17.3198C78.4861 17.1836 78.6676 17.0931 78.8039 17.0931H81.5291C81.8924 17.0931 82.1194 17.456 81.9831 17.8194C80.8931 20.1356 78.6677 21.6803 75.443 21.6803C72.2184 21.6803 70.0384 19.9544 69.2663 17.729C69.1754 17.4111 69.4024 17.0476 69.7203 17.0476" fill="#7D66AA" />
                      <path d="M78.1227 12.7328H72.8996C72.6271 12.7328 72.3999 12.4603 72.4907 12.1878C72.8995 10.689 73.8532 9.7356 75.6245 9.7356C77.1687 9.7356 78.2588 10.7345 78.5313 12.2332C78.5767 12.5057 78.3952 12.7328 78.1227 12.7328ZM75.5791 6.87427C71.4915 6.87427 68.6758 10.0989 68.6758 14.2774C68.6758 14.8678 69.1753 15.3219 69.7203 15.3219H82.0286C82.2556 15.3219 82.4826 15.1403 82.4372 14.8678C82.3009 10.099 79.894 6.87427 75.5339 6.87427" fill="#7D66AA" />
                      <path d="M20.0792 7.69141H17.3541C17.3541 7.69141 16.9908 7.82797 16.9454 8.00964L14.5837 16.9568L12.1766 8.00964C12.1766 8.00964 11.9495 7.69141 11.7679 7.69141H9.2698C9.2698 7.69141 8.90648 7.82797 8.86106 8.00964L6.59019 16.9568L4.31931 8.00964C4.31931 8.00964 4.09224 7.69141 3.91057 7.69141H1.14002C0.867517 7.69141 0.640446 7.96389 0.731281 8.23639L4.5918 21.4076C4.5918 21.4076 4.81887 21.7258 5.00054 21.7258H7.72562C7.72562 21.7258 8.08895 21.5893 8.13437 21.4076L9.95104 14.8223C10.2235 13.8231 10.5415 12.6876 10.587 12.4605V12.415V12.3241L10.6777 12.5969C10.7686 12.9602 11.0411 14.0048 11.2682 14.8677L13.0395 21.4531C13.0395 21.4531 13.2666 21.7707 13.4483 21.7707H16.1734C16.1734 21.7707 16.5367 21.6347 16.5821 21.4531L20.4879 8.28186C20.5788 8.00935 20.3517 7.73687 20.0792 7.73687" fill="#7D66AA" />
                      <path d="M36.7021 2.15063H39.4273C39.6998 2.15063 39.8814 2.37761 39.8814 2.6047V4.9665C39.8814 5.23901 39.6544 5.42057 39.4273 5.42057H36.7021C36.4296 5.42057 36.248 5.19359 36.248 4.9665V2.6047C36.248 2.33219 36.475 2.15063 36.7021 2.15063Z" fill="#7D66AA" />
                      <path d="M100.327 19.9697V18.3311H104.623C105.436 18.3311 106.069 18.1112 106.522 17.6716C106.988 17.232 107.221 16.6324 107.221 15.8731C107.221 15.0737 106.975 14.4342 106.482 13.9546C106.002 13.475 105.343 13.2352 104.503 13.2352H100.327V11.6365H104.303C105.116 11.6365 105.742 11.4433 106.182 11.057C106.635 10.6573 106.861 10.0911 106.861 9.35837C106.861 8.6656 106.648 8.13936 106.222 7.77965C105.809 7.40662 105.196 7.22011 104.383 7.22011H100.327V5.58144H104.703C106.009 5.58144 107.048 5.90118 107.82 6.54066C108.593 7.16682 108.98 8.02612 108.98 9.11856C108.98 9.81133 108.82 10.4242 108.5 10.9571C108.194 11.4766 107.767 11.883 107.221 12.1761C106.675 12.4558 106.055 12.5957 105.362 12.5957L105.462 12.1761C106.208 12.1761 106.875 12.3493 107.461 12.6956C108.047 13.0287 108.513 13.4883 108.86 14.0745C109.206 14.6607 109.379 15.3402 109.379 16.1129C109.379 16.8722 109.193 17.545 108.82 18.1312C108.46 18.7174 107.947 19.1704 107.281 19.4901C106.615 19.8099 105.842 19.9697 104.963 19.9697H100.327ZM98.7679 19.9697V5.58144H100.886V19.9697H98.7679ZM111.569 19.9697V5.58144H117.245C118.284 5.58144 119.17 5.75463 119.903 6.10102C120.635 6.43408 121.202 6.90703 121.601 7.51986C122.001 8.11938 122.201 8.83213 122.201 9.65812C122.201 10.4841 122.001 11.2035 121.601 11.8164C121.202 12.4292 120.635 12.9088 119.903 13.2552C119.17 13.6016 118.284 13.7748 117.245 13.7748H113.168V12.0562H117.185C118.144 12.0562 118.87 11.8497 119.363 11.4367C119.869 11.0104 120.123 10.4242 120.123 9.67811C120.123 8.93205 119.876 8.35252 119.383 7.93952C118.89 7.52652 118.157 7.32003 117.185 7.32003H113.688V19.9697H111.569ZM119.883 19.9697L112.868 12.7156H115.446L122.92 19.9697H119.883ZM123.943 19.9697L129.358 5.58144H131.197L126.021 19.9697H123.943ZM135.073 19.9697L129.898 5.58144H131.836L137.272 19.9697H135.073ZM126.68 14.2344H134.394V15.993H126.68V14.2344ZM144.895 20.1696C143.895 20.1696 142.969 19.9897 142.117 19.63C141.264 19.257 140.525 18.7441 139.899 18.0913C139.286 17.4251 138.806 16.6391 138.46 15.7332C138.113 14.8272 137.94 13.8347 137.94 12.7556C137.94 11.6765 138.107 10.6906 138.44 9.79801C138.786 8.89208 139.266 8.11271 139.879 7.45991C140.505 6.79379 141.244 6.28087 142.097 5.92117C142.949 5.56146 143.875 5.3816 144.875 5.3816C145.994 5.3816 146.999 5.60809 147.892 6.06105C148.785 6.50069 149.511 7.12685 150.07 7.93952C150.643 8.75219 150.996 9.69809 151.129 10.7772H149.051C148.878 9.6448 148.418 8.76552 147.672 8.13936C146.94 7.49988 146.014 7.18014 144.895 7.18014C143.949 7.18014 143.109 7.41328 142.377 7.87957C141.657 8.33253 141.098 8.97868 140.698 9.81799C140.298 10.644 140.098 11.6232 140.098 12.7556C140.098 13.8747 140.298 14.8606 140.698 15.7132C141.111 16.5525 141.677 17.2053 142.397 17.6716C143.116 18.1379 143.949 18.371 144.895 18.371C146.014 18.371 146.946 18.0579 147.692 17.4318C148.452 16.7923 148.911 15.9064 149.071 14.774H151.169C151.023 15.8664 150.663 16.819 150.09 17.6316C149.517 18.431 148.785 19.0571 147.892 19.5101C147.013 19.9497 146.014 20.1696 144.895 20.1696ZM153.43 19.9697V5.58144H155.549V19.9697H153.43ZM154.47 19.9697V18.2311H163.422V19.9697H154.47ZM154.47 13.3951V11.6565H162.703V13.3951H154.47ZM154.47 7.32003V5.58144H163.242V7.32003H154.47ZM170.551 20.1496C168.819 20.1496 167.433 19.7366 166.394 18.9106C165.355 18.0846 164.749 16.9056 164.575 15.3735H166.634C166.754 16.3727 167.153 17.132 167.833 17.6516C168.512 18.1712 169.431 18.431 170.59 18.431C171.563 18.431 172.296 18.2511 172.789 17.8914C173.295 17.5317 173.548 17.0188 173.548 16.3527C173.548 15.7532 173.382 15.2802 173.048 14.9338C172.715 14.5741 172.189 14.281 171.47 14.0545L168.972 13.2552C167.693 12.8422 166.754 12.3226 166.154 11.6965C165.555 11.0703 165.255 10.2776 165.255 9.3184C165.255 8.50573 165.455 7.8063 165.854 7.22011C166.267 6.63392 166.84 6.18095 167.573 5.86121C168.319 5.52815 169.185 5.36162 170.171 5.36162C171.69 5.36162 172.902 5.74797 173.808 6.52068C174.727 7.28006 175.253 8.3392 175.387 9.69809H173.328C173.168 8.79216 172.822 8.1327 172.289 7.7197C171.756 7.29338 171.023 7.08022 170.091 7.08022C169.212 7.08022 168.525 7.25341 168.033 7.5998C167.54 7.94618 167.293 8.43245 167.293 9.05861C167.293 9.56487 167.453 9.99118 167.773 10.3376C168.106 10.6706 168.652 10.9571 169.411 11.1969L172.029 12.0362C173.242 12.4225 174.134 12.9488 174.707 13.6149C175.293 14.281 175.586 15.1203 175.586 16.1329C175.586 17.4118 175.147 18.4043 174.267 19.1104C173.388 19.8032 172.149 20.1496 170.551 20.1496Z" fill="#7D66AA" />
                    </svg>
                    <h2>
                      A Commitment to Your Smile
                    </h2>
                  </div>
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
                              src="images/braces_sec41.png"
                              alt="Med Tech Excellence"
                              title="Med Tech Excellence"
                            />
                          </div>
                          <div className="tx">
                            <div className="t1">Med Tech Excellence</div>
                            <div className="t2">
                              Product Development by India's Largest team of Orthodontists.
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
                              src="images/braces_sec42.png"
                              alt="Advanced Manufacturing"
                              title="Advanced Manufacturing"
                            />
                          </div>
                          <div className="tx">
                            <div className="t1">Advanced Manufacturing</div>
                            <div className="t2">
                              Al-Enabled Product Designing and In-House Manufacturing.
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
                              src="images/braces_sec43.png"
                              alt="Braces Care Kits"
                              title="Braces Care Kits"
                            />
                          </div>
                          <div className="tx">
                            <div className="t1">Braces Care Kits</div>
                            <div className="t2">
                              Orthodontist designed braces home care kits available.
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
                              src="images/braces_sec44.png"
                              alt="Post Treatment Retainers"
                              title="Post Treatment Retainers"
                            />
                          </div>
                          <div className="tx">
                            <div className="t1">Post Treatment Retainers</div>
                            <div className="t2">
                              Customised removable invisible retainers available.
                            </div>
                          </div>
                        </div>
                      </div>
                    </SwiperSlide>
                  </Swiper>
                </div>
              </div>
            </section>





            <section className="container">
              {formText && formText?.form3?.position == "top" ? <Form3 formText={formText} handleFormSubmit={handleFormSubmit} sucessMessage={sucessMessage} errors={errors} handleInputChange={handleInputChange} isSubmitting={isSubmitting} /> : ""}
            </section>
            <section className="lp2-sec13 container">
              <div className="comparison-table">
                <h2>The Whistle Braces Advantage</h2>
                <div className="table-wrap">
                  <table>
                    <thead>
                      <tr>
                        <th>Features</th>
                        <th className="column2">
                          <img
                            src="/images/whistle-logo-new.png"
                            alt="brand logo"
                            width={"100px"}
                          />
                        </th>
                        <th>Other Brands</th>
                      </tr>
                    </thead>
                    <tbody>
                      {data.map((item, index) => (
                        <tr key={index}>
                          <td>{item.feature}</td>
                          <td className="column2">
                            {item.whistle ? (
                              <span className="check">
                                <svg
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
                                </svg>
                              </span>
                            ) : (
                              <span className="cross">
                                <svg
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
                                </svg>
                              </span>
                            )}
                          </td>
                          <td>
                            {item.otherBrands ? (
                              <span className="check">
                                <svg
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
                                </svg>
                              </span>
                            ) : (
                              <span className="cross">
                                <svg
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
                                </svg>
                              </span>
                            )}
                          </td>
                        </tr>
                      ))}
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
                    Got Questions?<br /> <span>We’ve got answers</span>
                  </h1>
                </div>
                <div className="ct">
                  <div className="acc">
                    <div
                      className={`acc_btn js-toggle ${(activeToggle === 1) ? 'active' : ''}`}
                      onClick={() => handleToggle(1)}
                    >
                      How do I know if I need braces?
                    </div>
                    {activeToggle === 1 && (
                      <div className="acc_tx">
                        <div className="t1">
                          <ul>
                            <li>Signs and Symptoms: Common indicators include crowded or crooked teeth, difficulty biting or chewing, an overbite/underbite, or noticeable gaps.</li>
                            <li>Professional Evaluation: Only a dentist or orthodontist can determine whether you need braces through a clinical exam, X-rays, and impressions or scans of your teeth.</li>
                          </ul>
                        </div>
                      </div>
                    )}
                  </div>

                  <div className="acc">
                    <div
                      className={`acc_btn js-toggle ${(activeToggle === 2) ? 'active' : ''}`}
                      onClick={() => handleToggle(2)}
                    >
                      What are the different types of braces available?
                    </div>
                    {activeToggle === 2 && (
                      <div className="acc_tx">
                        <div className="t1">
                          <ol>
                            <li>Metal Braces (Traditional):</li>
                            <ul>
                              <li>
                                Made of stainless steel brackets and wires.
                              </li>
                              <li>
                                Often the most cost-effective but also the most noticeable.
                              </li>
                            </ul><br />
                            <li>Ceramic Braces:</li>
                            <ul>
                              <li>
                                Similar design to metal braces but use tooth-colored or clear brackets.
                              </li>
                              <li>
                                Less noticeable than metal but can be more fragile.
                              </li>
                            </ul><br />
                            <li>Lingual Braces:</li>
                            <ul>
                              <li>
                                Brackets placed on the back (tongue side) of the teeth.
                              </li>
                              <li>
                                Virtually invisible, but can be more challenging to clean and adjust.
                              </li>
                            </ul><br />
                            <li>Clear Aligners (e.g., Invisalign):</li>
                            <ul>
                              <li>
                                Removable trays that straighten teeth without traditional brackets and wires.
                              </li>
                              <li>
                                Nearly invisible, but require patient compliance (wearing them 20–22 hours a day).
                              </li>
                            </ul>
                          </ol>

                        </div>
                      </div>
                    )}
                  </div>

                  <div className="acc">
                    <div
                      className={`acc_btn js-toggle ${(activeToggle === 3) ? 'active' : ''}`}
                      onClick={() => handleToggle(3)}
                    >
                      Which type of braces is best for me?
                    </div>
                    {activeToggle === 3 && (
                      <div className="acc_tx">
                        <div className="t1">
                          <ul>
                            <li>Individual Needs: Each treatment type has advantages and drawbacks. Your orthodontist will recommend an option based on your specific alignment issues, lifestyle, and budget.</li>
                            <li>Aesthetic Preferences: If you are concerned about appearance, ceramic or lingual braces and clear aligners may be preferable to metal braces.</li>
                            <li>Complex Cases: More severe bite or alignment issues may require metal or ceramic braces, as they often allow for more precise control.</li>
                          </ul>
                        </div>
                      </div>
                    )}
                  </div>

                  <div className="acc">
                    <div
                      className={`acc_btn js-toggle ${(activeToggle === 4) ? 'active' : ''}`}
                      onClick={() => handleToggle(4)}
                    >
                      How long will I have to wear braces?
                    </div>
                    {activeToggle === 4 && (
                      <div className="acc_tx">
                        <div className="t1">
                          <ul>
                            <li>Typical Duration: On average, braces are worn for 1–3 years.</li>
                            <li>Factors Influencing Time: The complexity of the case, the type of braces, and patient compliance (following care instructions, attending regular check-ups) all affect treatment length.</li>
                          </ul>
                        </div>
                      </div>
                    )}
                  </div>

                  <div className="acc">
                    <div
                      className={`acc_btn js-toggle ${(activeToggle === 5) ? 'active' : ''}`}
                      onClick={() => handleToggle(5)}
                    >
                      Do braces hurt? What can I expect during treatment?
                    </div>
                    {activeToggle === 5 && (
                      <div className="acc_tx">
                        <div className="t1">
                          <ul>
                            <li>Initial Discomfort: You may feel some soreness or pressure for a few days after the braces are first applied or after each adjustment.</li>
                            <li>Pain Management: Over-the-counter pain relievers (e.g., ibuprofen) can help alleviate discomfort. Orthodontic wax can be applied to brackets or wires that irritate the inside of your cheeks or lips.</li>
                            <li>Adjustment Period: Most patients adapt to the feeling within a couple of weeks.</li>
                          </ul>
                        </div>
                      </div>
                    )}
                  </div>

                  <div className="acc">
                    <div
                      className={`acc_btn js-toggle ${(activeToggle === 6) ? 'active' : ''}`}
                      onClick={() => handleToggle(6)}
                    >
                      How often will I need to visit the orthodontist?
                    </div>
                    {activeToggle === 6 && (
                      <div className="acc_tx">
                        <div className="t1">
                          <ul>
                            <li>Regular Adjustments: Appointments are typically every 4–8 weeks.</li>
                            <li>Appointment Purpose: Your orthodontist will check your progress, tighten or change wires, and ensure everything is moving as planned.</li>
                          </ul>
                        </div>
                      </div>
                    )}
                  </div>
                  <div className="acc">
                    <div
                      className={`acc_btn js-toggle ${(activeToggle === 7) ? 'active' : ''}`}
                      onClick={() => handleToggle(7)}
                    >
                      How do I care for my braces?
                    </div>
                    {activeToggle === 7 && (
                      <div className="acc_tx">
                        <div className="t1">
                          <ul>
                            <li>Brushing & Flossing: Use a soft-bristled toothbrush and fluoride toothpaste; brush after every meal if possible. Special floss threaders or water flossers can help clean between teeth and around brackets.</li>
                            <li>Orthodontic Wax: Helps protect your cheeks and lips from bracket and wire irritation.</li>
                            <li>Avoid Damaging Behaviors: Nail biting, chewing on pens or pencils, and using your teeth as “tools” can damage braces.</li>
                          </ul>
                        </div>
                      </div>
                    )}
                  </div>

                  <div className="acc">
                    <div
                      className={`acc_btn js-toggle ${(activeToggle === 8) ? 'active' : ''}`}
                      onClick={() => handleToggle(8)}
                    >
                      Will I have any dietary restrictions while wearing braces?
                    </div>
                    {activeToggle === 8 && (
                      <div className="acc_tx">
                        <div className="t1">
                          <ul>
                            <li>Foods to Avoid: Sticky or chewy foods (gum, taffy, caramel), hard foods (nuts, popcorn kernels, ice), and sugary beverages can damage braces or increase the risk of cavities.</li>
                            <li>Smart Choices: Soft foods like pasta, steamed vegetables, yogurt, and cut-up fruits.</li>
                            <li>Habit Changes: Cutting harder foods into small pieces or cooking them until soft can help avoid damage.</li>
                          </ul>
                        </div>
                      </div>
                    )}
                  </div>
                  <div className="acc">
                    <div
                      className={`acc_btn js-toggle ${(activeToggle === 9) ? 'active' : ''}`}
                      onClick={() => handleToggle(9)}
                    >
                      What happens if a bracket or wire breaks?
                    </div>
                    {activeToggle === 9 && (
                      <div className="acc_tx">
                        <div className="t1">
                          <ul>
                            <li>Contact Your Orthodontist: Make an appointment as soon as possible to avoid disrupting treatment.</li>
                            <li>Temporary Fixes: Orthodontic wax can secure a loose bracket or poking wire. If a wire comes out, you can use clean tweezers to gently guide it back in place until you see your orthodontist.</li>
                          </ul>
                        </div>
                      </div>
                    )}
                  </div>
                  <div className="acc">
                    <div
                      className={`acc_btn js-toggle ${(activeToggle === 10) ? 'active' : ''}`}
                      onClick={() => handleToggle(10)}
                    >
                      Will wearing braces affect my speech?
                    </div>
                    {activeToggle === 10 && (
                      <div className="acc_tx">
                        <div className="t1">
                          <ul>
                            <li>Minor Speech Changes: Some patients with lingual braces or aligners notice slight lisping initially.</li>
                            <li>Adaptation: Most people adjust after a few days or weeks, and speech returns to normal.</li>
                          </ul>
                        </div>
                      </div>
                    )}
                  </div>
                  <div className="acc">
                    <div
                      className={`acc_btn js-toggle ${(activeToggle === 11) ? 'active' : ''}`}
                      onClick={() => handleToggle(11)}
                    >
                      Are braces suitable for adults?
                    </div>
                    {activeToggle === 11 && (
                      <div className="acc_tx">
                        <div className="t1">
                          <ul>
                            <li>Adult Orthodontics: Yes. Many adults opt for braces or clear aligners to correct alignment, improve function, or enhance aesthetics. Treatment might take a bit longer than in adolescents, but it’s just as effective.</li>
                          </ul>
                        </div>
                      </div>
                    )}
                  </div>
                  <div className="acc">
                    <div
                      className={`acc_btn js-toggle ${(activeToggle === 12) ? 'active' : ''}`}
                      onClick={() => handleToggle(12)}
                    >
                      How can I maintain my oral hygiene while wearing braces?
                    </div>
                    {activeToggle === 12 && (
                      <div className="acc_tx">
                        <div className="t1">
                          <ol>
                            <li>Regular Brushing: Brush at least twice a day (preferably after every meal) using proper technique around brackets and wires.</li>
                            <li>Flossing Aids: Use floss threaders, interdental brushes, or water flossers to remove plaque between teeth.</li>
                            <li>Mouth Rinse: An antiseptic mouthwash can help reduce bacteria buildup.</li>
                            <li>Professional Cleanings: Continue regular dental cleanings and check-ups.</li>
                          </ol>
                        </div>
                      </div>
                    )}
                  </div>
                  <div className="acc">
                    <div
                      className={`acc_btn js-toggle ${(activeToggle === 13) ? 'active' : ''}`}
                      onClick={() => handleToggle(13)}
                    >
                      What happens after braces come off? Will I need a retainer?
                    </div>
                    {activeToggle === 13 && (
                      <div className="acc_tx">
                        <div className="t1">
                          <ul>
                            <li>Retention Phase: Most patients need to wear a retainer (either removable or fixed behind the teeth) to prevent teeth from shifting back.</li>
                            <li>Duration: Retainer use varies. Some patients only wear it at night, while others may need full-time wear initially.</li>
                            <li>Long-Term Maintenance: Consistent retainer use is crucial for preserving your new smile.</li>
                          </ul>
                        </div>
                      </div>
                    )}
                  </div>
                  <div className="acc">
                    <div
                      className={`acc_btn js-toggle ${(activeToggle === 14) ? 'active' : ''}`}
                      onClick={() => handleToggle(14)}
                    >
                      How can I maintain my results after braces?
                    </div>
                    {activeToggle === 14 && (
                      <div className="acc_tx">
                        <div className="t1">
                          <ol>
                            <li>Wear Your Retainer: Exactly as directed by your orthodontist.</li>
                            <li>Regular Check-ups: Continue seeing your dentist/orthodontist for follow-up visits.</li>
                            <li>Healthy Habits: Maintain good oral hygiene and be mindful of habits that could move your teeth (e.g., grinding, nail biting).</li>
                          </ol>
                        </div>
                      </div>
                    )}
                  </div>
                  <div className="acc">
                    <div
                      className={`acc_btn js-toggle ${(activeToggle === 15) ? 'active' : ''}`}
                      onClick={() => handleToggle(15)}
                    >
                      Is there a “best time” to get braces?
                    </div>
                    {activeToggle === 15 && (
                      <div className="acc_tx">
                        <div className="t1">
                          <ul>
                            <li>Adolescence: Orthodontic treatment is often started in early adolescence because the jaw is still growing, making teeth easier to move.</li>
                            <li>Pre-Teens: An early orthodontic evaluation (around age 7) can help identify potential issues. Some children benefit from interceptive orthodontic treatments before their teenage years.</li>
                            <li>Adults: There is no upper age limit. Braces are effective at any age.</li>
                          </ul>
                        </div>
                      </div>
                    )}
                  </div>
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

export default ClearAligners;

    