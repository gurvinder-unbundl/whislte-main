import React, { useState, useEffect, useRef } from "react";
import axios from "axios";

import HeaderLanding from "./layouts/HeaderLanding.js";
// import FooterLanding from "./layouts/FooterLanding";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { OverlayLoader } from "./OverlayLoader.js";
import Loading from "./Loading.js";
import PageNotFound from "./PageNotFound.js";

//import WithMindExpressionScript1 from "./WithMindExpressionScript1.js";

const SmileAssesmentNew = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: "",
    phoneNumber: "",
    city: "",
    otp: "",
    isConsent2: false,
  });

  const [loading, setLoading] = useState(false);
  const [loadings, setLoadings] = useState(false);
  const [isSubmit, setIsSubmit] = useState(false);

  const [timer, setTimer] = useState(120);
  const [timerActive, setTimerActive] = useState(true);
  const [enteredOtp, setEnteredOtp] = useState("");
  const [verificationResult, setVerificationResult] = useState("");
  const [otp, setOtp] = useState("");
  const [verified, setVerified] = useState(false);
  const [cityList, setCityList] = useState([]);
  const [formId, setFormId] = useState("");
  //const [showOtpVerifiedLoader, setShowOtpVerifiedLoader] = useState(false)
  const [otpMessage, setOtpMessage] = useState(null);
  const [firstGallery, setFirstGallery] = useState([]);
  const [windowWidth, setWindowWidth] = useState(window.innerWidth);
  const [isExist , setIsExist] = useState(false);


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

  const generateFormId = () => {
    const newFormId = generateUniqueId();
    setFormId(newFormId);
  };

  const generateUniqueId = () => {
    const timestamp = Math.floor(new Date().getTime() / 3600);
    const randomNumber = Math.floor(Math.random() * 10);
    const uniqueId = `${timestamp}-${randomNumber}`;
    return uniqueId;
  };


    const isCampaignExist = async () => {
      try {
        const response = await axios.get(
          `${process.env.REACT_APP_API_URL}CampaignPageExist`, 
          {
            params: {
              utm_campaign: utmCampaign,
            },
          }
        );
        setIsExist(response.data?.data);
      } catch (error) {
        console.error("Error fetching cities:", error);
      }
    };
  

  useEffect(() => {
    generateFormId();
    isCampaignExist();
  }, []);

  const validateForm = () => {
    const newErrors = {};

    // Validate Name
    if (!formData.name.trim()) {
      newErrors.name = "Name is required";
    }

    if (!formData.phoneNumber.trim()) {
      newErrors.phoneNumber = "Phone number is required";
    } else if (!/^\d{10}$/.test(formData.phoneNumber)) {
      newErrors.phoneNumber = "Phone number must be 10 digits ";
    } else if (!/^[6-9][0-9]{9}$/.test(formData.phoneNumber)) {
      newErrors.phoneNumber = "Invalid phone number";
    }

    if (!formData.city) {
      newErrors.city = "City is required";
    }
    // if( !formData.otp.trim()) {
    //   newErrors.otp = 'Otp is required';
    // }

    //   if (!enteredOtp.trim()) { // Check for enteredOtp instead of formData.otp
    //     newErrors.otp = 'OTP is required';
    // }
    if (!formData.isConsent2) {
      newErrors.isConsent2 = "You must agree to the terms";
    }

    return newErrors;
  };

  const urlParams = new URLSearchParams(window.location.search);
  const utmSource = urlParams.get("utm_source");
  const utmMedium = urlParams.get("utm_medium");
  const utmCampaign = urlParams.get("utm_campaign");
  const gadSource = urlParams.get("gad_source");
  const gclid = urlParams.get("gclid");
  const utmTerm = urlParams.get("utm_term");

  const handleLinkClick = (event) => {
    event.preventDefault(); // Prevent the default behavior of the link

    // Navigate to the next page with state data
    navigate("/smile-assessment-new-v2-questionnaire", {
      state: {
        utmSource,
        utmMedium,
        utmCampaign,
        gadSource,
        gclid,
        utmTerm,
        // name: formData.name,
        // phoneNumber: formData.phoneNumber,
        // city: formData.city,
        formId,
        form_type: "Campaign Assessment New V2",
        corporate: null,
      },
    });
  };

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

  const minutes = Math.floor(timer / 60);
  const seconds = timer % 60;

  useEffect(() => {
    getcityList();
    fetchData();
  }, []);

  const getcityList = async () => {
    try {
      const result = await axios.get(
        `${process.env.REACT_APP_API_URL}location`
      );
      const data = result.data.data;
      setCityList(data);
    } catch (error) {
    } finally {
    }
  };

  const fetchData = async () => {
    try {
      setLoading(true);
      const [galleryResponse] = await Promise.all([
        axios.get(`${process.env.REACT_APP_API_URL}gallery`),
      ]);
      const firstGallery = galleryResponse.data.data.filter(
        (item) => item.id === 192
      );
      console.log("BannerSlides data:", firstGallery);
      setFirstGallery(firstGallery);
    } catch (error) {
      console.error("Error fetching data:", error);
    } finally {
      setLoading(false);
    }
  };

  const changeImageMobile = () => {
    return windowWidth < 767 ? "images/mb_" : "images/";
  };

  // Call changeImageMobile function here
  useEffect(() => {
    changeImageMobile();
  }, [windowWidth]);

  const BannerSlides = React.memo(({ data }) => {
    const { image_url, mobile_img_url, img_title, img_alt_text } = data;

    // Detect the screen width and choose the appropriate image
    const updatedSrc = window.innerWidth < 767 ? mobile_img_url : image_url;

    const [loading, setLoading] = React.useState(true);

    React.useEffect(() => {
      const image = new Image();
      image.onload = () => {
        setLoading(false);
      };
      image.src = updatedSrc;

      return () => {
        image.onload = null;
      };
    }, [updatedSrc]);

    if (loading) {
      return <div>Loading...</div>;
    }

    return (
      <img
        loading="lazy"
        src={updatedSrc}
        alt={img_alt_text}
        title={img_title}
        className="banner-img"
      />
    );
  });


  return (
    <>
      <HeaderLanding />
      <style>
        {`
          .lk2 {
            display:none;
          }
        `}
      </style>
      {loading ? (
        <Loading />
      ) : isExist === false && loading === false? (<PageNotFound />): (
        <div className="pgProduct landing smile">
          <section className="section sec1 sa-all new-sec1">
            <div className="left_content">
              {firstGallery.length > 0 ? (
                firstGallery.map((data, index) => (
                  <div
                    key={index}
                    rel="noopener noreferrer"
                    onClick={handleLinkClick}
                  >
                    <img
                      key={index}
                      src={data.image_url}
                      alt={data.img_alt_text || "Image"}
                      title={data.img_title || "Image Title"}
                      className="banner-img desk"
                    />{" "}
                  </div>
                ))
              ) : (
                <p>No image found.</p>
              )}

              {firstGallery.length > 0 ? (
                firstGallery.map((data, index) => (
                  <div
                    key={index}
                    rel="noopener noreferrer"
                    onClick={handleLinkClick}
                  >
                    {" "}
                    <img
                      key={index}
                      src={data.mobile_img_url}
                      alt={data.img_alt_text || "Image"}
                      title={data.img_title || "Image Title"}
                      className="banner-img smile mob"
                    />
                  </div>
                ))
              ) : (
                <p>No image found.</p>
              )}
              {/* {firstGallery.map((data, index) => (
                  <BannerSlides key={index} data={data} />
                ))} */}
            </div>
          </section>
        </div>
      )}

      {/* <FooterLanding /> */}
    </>
  );
};
export default SmileAssesmentNew;

//export default WithMindExpressionScript1(SmileAssesmentNew)
