import React ,{useState,useEffect,useRef,useMemo} from "react";
import axios from "axios";
import HeaderLanding  from "./layouts/HeaderLanding.js";
import FooterLanding from "./layouts/FooterLanding.js";
import Loading from "./Loading.js";
import { Link, useParams } from 'react-router-dom';
import Faq from "./Faq.js";
import { useNavigate
} from 'react-router-dom';
import { Swiper, SwiperSlide } from 'swiper/react';
// Import Swiper styles
import 'swiper/css';
import 'swiper/css/effect-fade';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import 'swiper/css/autoplay';
import { OverlayLoader } from "./OverlayLoader.js";

import WithMindExpressionScript from "./WithMindExpressionScript.js";
import ReactPlayer from 'react-player';
import PageNotFound from "./PageNotFound.js";


const LandingPage = () => {
    const [loading, setLoading] = useState(false);
    const [productsData, setProductsData] = useState([]);
    const [selectedProduct, setSelectedProduct] = useState(null);
    const [productCategoryData, setProductCategoryData] = useState([]);
    const [detailsPopupVisible, setDetailsPopupVisible] = useState(false);
    const [bookingPopupVisible, setBookingPopupVisible] = useState(false);
    const [thirdGallery, setThirdGallery] = useState([]);
    const [videoUrl, setVideoUrl] = useState(null);
    const [popupVisible, setPopupVisible] = useState(false);
    const videoRef = useRef(null);
    const topNavRef = useRef(null);
    const [activesTab, setActivesTab] = useState(false);
    const [activeTab, setActiveTab] = useState('1');
    const [galleryData, setGalleryData] = useState([]);
    const [captcha, setCaptcha] = useState(null);
    const [cityList, setCityList] = useState([]);
    const [formData, setFormData] = useState({
        name: '',
        phoneNumber: '',
        isConsent2: false, 
        otp: '',
    });
    const [sucessMessage, setSucessMessage] = useState(null);
    const [otpMessage, setOtpMessage] = useState(null)
    const [errors, setErrors] = useState({});
    const errorRef = useRef(null); // Create a ref for the input with an error
    const [agreeChecked, setAgreeChecked] = useState(false); // State for checkbox
    const navigate = useNavigate();
    const[loadings,setLoadings] =useState(false) 
    const [otp,setOtp] = useState('')
    const [isSubmit, setIsSubmit] = useState(false)
    const [ verified, setVerified] =useState(false)
    const [timerActive, setTimerActive] = useState(true);
    const [verificationResult, setVerificationResult] = useState('');
    const [enteredOtp, setEnteredOtp] = useState('');
    const [timer, setTimer] = useState(120);
    const [formId, setFormId] = useState('');
    const [showOtpVerifiedLoader, setShowOtpVerifiedLoader] = useState(false)
    const [cms, setCms] = useState([]);
    const [firstGallery, setFirstGallery] = useState([]);
	  const [windowWidth, setWindowWidth] = useState(window.innerWidth);
    
    const [phoneNumbers, setPhoneNumbers] = useState('1800 309 5252');
    const [isExist , setIsExist] = useState(false);


    useEffect(() => {
      const urlParams = new URLSearchParams(window.location.search);
      const DID = urlParams.get('DID');
  
      if (DID) {
        setPhoneNumbers(DID);
      }
    },[])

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
      const timestamp = Math.floor(new Date().getTime()/3600); 
      const randomNumber = Math.floor(Math.random() * 10);
      const uniqueId = `${timestamp}-${randomNumber}`; 
      return uniqueId;
    };

   

    useEffect(() => {
        const handleScroll = () => {
            const topNav = topNavRef.current;
            const headerHeight = 70;

            if (topNav) {
                const topNavH = topNav.offsetHeight;
                const topNavPos = document.getElementById('topnavpos');
                const topNavPosY = topNavPos.offsetTop;
                const yScroll = window.scrollY;

                if (yScroll > (topNavPosY - headerHeight)) {
                    topNav.classList.add('scroll');
                    topNavPos.style.height = `${topNavH}px`;
                    if (window.innerWidth <= 1200) {
                        topNav.style.display = "block";
                    }
                } else {
                    topNav.classList.remove('scroll');
                    topNavPos.style.height = '0px';
                    if (window.innerWidth <= 1200) {
                        topNav.style.display = "none";
                    }
                }

                for (let i = 0; i < topNav.children[1].childElementCount; i++) {
                    scrollFunc(i);
                }
            }
        };

        window.addEventListener('scroll', handleScroll);

        return () => {
            window.removeEventListener('scroll', handleScroll);
        };
    }, []);

    const scrollFunc = (prmNum) => {
        const topNav = topNavRef.current;
        const headerHeight = 70;
        const yScroll = window.scrollY;
        const topNavH = topNav.offsetHeight;
        const staticOffset = headerHeight + topNavH;
        const secElem = document.getElementById(`sec${prmNum + 1}`);

        if(secElem){
            if (yScroll > (secElem.offsetTop - staticOffset)) {
            for (let i = 0; i < topNav.children[1].childElementCount; i++) {
                topNav.children[1].children[i].classList.remove('active');
            }
            topNav.children[1].children[prmNum].classList.add('active');
            topNav.children[0].innerHTML = topNav.children[1].children[prmNum].innerHTML;
        }
    }
    };

    const handleCheckboxChange = (event) => {
        const {name, checked} = event
        setFormData({...setFormData, [name]: checked})
        // setAgreeChecked(event.target.checked);
    };
    const handleInputChange = (event) => {
        let { name, value, checked } = event.target;
        if (name === "phoneNumber") {
          value = value.replace(/[^0-9]/g,"")
        }

        if (name === "name" && !/^[a-zA-Z\s]*$/.test(value)) {
          setErrors((prevErrors) => ({
            ...prevErrors,
            [name]: "Name is required",
          }));
          return; 
        }


        setFormData({ ...formData, [name]: name === "isConsent2" ? checked :value });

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
                [name]: "Phone number must be 10 digits", 
              }));
            } else if (!/^[6-9][0-9]{9}$/.test(value)) {
              setErrors((prevErrors) => ({
                ...prevErrors,
                [name]: "Invalid phone number", 
              }));
            }
          }
           else {
            setErrors((prevErrors) => ({
              ...prevErrors,
              [name]: "Phone number is required",
            }));
          }
        } else if (name === "isConsent2") {
         
            if (!checked) {
              setErrors((prevErrors) => ({
                ...prevErrors,
                [name]: "You must agree to the terms", 
              }));
            } else {
              setAgreeChecked(true)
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
    
        // Validate Name
        if (!formData.name.trim()) {
            newErrors.name = 'Name is required';
        }

        if (!formData.phoneNumber.trim()) {
            newErrors.phoneNumber = 'Phone number is required';
        } else if ( !/^\d{10}$/.test(formData.phoneNumber)) {
            newErrors.phoneNumber = 'Phone number must be 10 digits';
        } else if (!/^[6-9][0-9]{9}$/.test(formData.phoneNumber)) {
          newErrors.phoneNumber = 'Invalid phone number'; 
      } 
      
        if (!formData.isConsent2) {
            newErrors.isConsent2 = 'You must agree to the terms';
        }
      //   if (!formData.otp) {
      //     newErrors.isConsent2 = 'Otp is required';
      // }
        return newErrors;
    };
    

    const handleBookingForm = async (event) => {
        try {
            event.preventDefault();
            const newErrors = validateForm();
            if (Object.keys(newErrors).length > 0) {
                setErrors(newErrors);
                if (errorRef.current) {
                    errorRef.current.scrollIntoView({ behavior: 'smooth', block: 'center' });
                }
                return;
            }else {
              // setLoadings(true)
              setShowOtpVerifiedLoader(true)
              setErrors(newErrors)
          }
           
            const otpResult = await axios({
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
    
          if (otpResult.status === 201) {
            setSucessMessage("OTP request sent successfully");
            const receivedOtp = otpResult?.data?.data?.otp;
            setOtp(receivedOtp);
    
            setTimeout(() => {
              setShowOtpVerifiedLoader(false)
              setIsSubmit(true);
              setTimer(120);
              setSucessMessage(null);
            }, 1000);
          } else {
            setSucessMessage("OTP  sent request failed");
            setIsSubmit(true);
            setShowOtpVerifiedLoader(false)
            setTimeout(() => {
              setSucessMessage(null);
            }, 500);
            console.error("Failed to submit form: ", otpResult.status);
          }
        } catch (error) {
          setSucessMessage("OTP  sent request failed");
          setIsSubmit(true);
          setShowOtpVerifiedLoader(false)
    
          setTimeout(() => {
            setSucessMessage(null);
          }, 500);
          console.error("Error submitting form: ", error);
        }
    };

    const handleTabClick = (tabId) => {
        setActiveTab(tabId);
        setActivesTab(false);
        // Scroll to the corresponding section if needed
        const section = document.getElementById(`sec${tabId}`);
        if (section) {
            section.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    };
    const handleMenuToggle = () => {
        setActivesTab(prevActiveTab => !prevActiveTab);
        // setActiveClick(true);
    };

    useEffect(() => {
        fetchData();
    }, [])

    const fetchData = async () => {
        try {
            setLoading(true);
            const [productListingResponse,galleryResponse,productCategoryResponse,cmsResponse] = await Promise.all([
                axios.get(`${process.env.REACT_APP_API_URL}productsListingByCatgeory/aligners`),
                axios.get(`${process.env.REACT_APP_API_URL}gallery`),
                axios.get(`${process.env.REACT_APP_API_URL}categoryDataBySlug/aligners`),
                axios.get(`${process.env.REACT_APP_API_URL}cms`),
                ]);
                const cmsData = cmsResponse.data.data.filter(
                  (item) => item.slug === 'careers'
                );
                setCms(cmsData);
                const thirdGallery = galleryResponse.data.data.filter(item => item.gallery_category_id === 32);
                const firstGallery = galleryResponse.data.data.filter((item) => item.id === 164);
            setFirstGallery(firstGallery);
            setProductsData(productListingResponse.data.data);
            setGalleryData(galleryResponse.data.data);
            setThirdGallery(thirdGallery);
            setProductCategoryData(productCategoryResponse.data.data[0]);
        } catch (error) {
            console.error('Error fetching data:', error);
        } finally {
            setLoading(false);
        }
    };


    function formatPrice(price) {
        // Convert to number if it's a string
        const numericPrice = typeof price === 'string' ? parseFloat(price) : price;
        // Format using toLocaleString
        const formattedPrice = numericPrice?.toLocaleString('en-IN', { style: 'currency', currency: 'INR' });
        // Remove decimal part
        const integerPart = formattedPrice?.split('.')[0];
        return integerPart;
    }

    const openDetailsPopup = (data) => {
        setSelectedProduct(data);
        setDetailsPopupVisible(true);
        document.body.classList.add('modal-open');

    };

    const closeDetailsPopup = () => {
        setDetailsPopupVisible(false);
        document.body.classList.remove('modal-open');
        handleTabClick(99)
    };



    const urlParams = new URLSearchParams(window.location.search);
    const utmSource = urlParams.get('utm_source');
    const utmMedium = urlParams.get('utm_medium');
    const utmCampaign = urlParams.get('utm_campaign');
    const gadSource = urlParams.get('gad_source');
    const gclid = urlParams.get('gclid');
    const utmTerm = urlParams.get('utm_term');

    	// Function to handle opening the video popup
        const openPopupVideo = (url) => {
            setVideoUrl(url);
            setPopupVisible(true);
        };
         useEffect(() => {
            const handleCanPlayThrough = () => {
                // Check if the videoRef is available and the popup is still visible
                if (videoRef.current && popupVisible) {
                    // Play the video
                    videoRef.current.play().then(() => {
                        // Video started playing successfully
                        console.log('Video started playing');
                    }).catch(error => {
                        // Video playback failed
                        console.error('Video playback failed: ', error.message);
                    });
                }
            };
    
            videoRef.current?.addEventListener('canplaythrough', handleCanPlayThrough);
            return () => {
                // Cleanup event listener
                videoRef.current?.removeEventListener('canplaythrough', handleCanPlayThrough);
    
            };
        }, [popupVisible, videoUrl]);
        
         const closePopupVideo = () => {
            if (videoRef.current) {
                videoRef.current.pause();
            }
            setPopupVisible(false);
        };

        const handleVerifyOtp = async(event) => {
          event.preventDefault()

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
          if (!formData.otp.trim()) {
            setErrors((prevErrors) => ({
              ...prevErrors,
              otp: 'Otp is required',
            }));
            return; 
          } else {
            setShowOtpVerifiedLoader(true)
          }
          
          
          if (enteredOtp ===  otp) {              
            setOtpMessage("OTP Verified")
            setVerified(true)
            setVerificationResult('OTP Verified');
            // setTimer(0)
            // setTimeout(() => {
            //   setVerified(true)
            //   setTimerActive(false);
            //   navigate('/thank-you')
            //   setOtpMessage(null)
            //   setShowOtpVerifiedLoader(false)
            // }, 3000)
            try{
              const bookingResult = await axios({
                method: "post",
                url: `${process.env.REACT_APP_API_URL}addCampaignBooking`,
                headers: {
                  "Content-Type": "application/json",
                },
                data: {
                  name: formData.name,
                  mobile: formData.phoneNumber,
                  city: formData.city,
                  dnd_override_status: agreeChecked,
                  utm_source: utmSource,
                  utm_medium: utmMedium,
                  utm_campaign: utmCampaign,
                  gad_source: gadSource,
                  gclid: gclid,
                  utm_term : utmTerm,
                  verify_user: otp,
                  form_type: 'landing_page',
                  corrpoate: null,
                  form_id: formId,
                 
                },
              });
        
        
              if (bookingResult.status === 201) {
                setSucessMessage("Booking Data has been successfully added");
                setTimeout(() => {
                  navigate("/thank-you");
                  setSucessMessage(null);
                  // closeBookingPopup();
                }, 3000);
                setFormData({
                  name: "",
                  phoneNumber: "",
                  otp: "",
                });
                setShowOtpVerifiedLoader(false);
              } else {
                console.error("Failed to submit form: ", bookingResult.status);
                setSucessMessage("Booking Data has been successfully added");
                setTimeout(() => {
                  navigate("/thank-you");
                  setSucessMessage(null);
                  // closeBookingPopup();
                }, 1000);
                setShowOtpVerifiedLoader(false);
              }
           
              // setSucessMessage("OTP Verified")
        
              setTimer(0);
        
              setTimeout(() => {
                setTimerActive(false);
                setShowOtpVerifiedLoader(false);
                setSucessMessage(null)
                setOtpMessage(null);
                navigate("/thank-you");
              }, 1000);
            } catch{
              // console.error("Failed to submit form: ", bookingResult.status);
              setSucessMessage("Booking Data has been successfully added");
              setTimeout(() => {
                navigate("/thank-you");
                setSucessMessage(null);
                // closeBookingPopup();
              }, 1000);
              setShowOtpVerifiedLoader(false);
          }
             
          } else {
            setOtpMessage("OTP Verification Failed")
            setTimeout(() => {
              setVerificationResult('OTP Verification Failed');
              setShowOtpVerifiedLoader(false) 
              setOtpMessage(null)
              // navigate('/thank-you') 
            }, 3000)
          }
        };

        useEffect(() => {
          const intervalId = setInterval(() => {
            setTimer(prevTimer => {
              if (prevTimer === 0) {
                clearInterval(intervalId); 
                setTimerActive(false);
                return 0; 
              } else {
                setTimerActive(true);
                return prevTimer - 1; 
              }
            });
          }, 1000);
        

          return () => clearInterval(intervalId);
        }, [isSubmit,timerActive]);
        
        const minutes = Math.floor(timer / 60);
        const seconds = timer % 60;

        const handleResendClick = async (event) => {
          event.preventDefault();
          setShowOtpVerifiedLoader(true)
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
              setOtpMessage("OTP resend successfully")
              setTimer(120); 
              setShowOtpVerifiedLoader(false)
              setTimerActive(true); 
              setTimeout(()=>{
                setOtpMessage(null)
              },3000)
    
            } else {
              setOtpMessage("OTP resend request failed")
              console.error('Failed to resend OTP: ', resendResult.status);
              setShowOtpVerifiedLoader(false);
              setTimeout(()=>{
                setOtpMessage(null)
              },1500)
            }
          } catch (error) {
            setOtpMessage("OTP resend request failed")
            console.error("Error resending OTP: ", error);
            setShowOtpVerifiedLoader(false);
            setTimeout(()=>{
              setOtpMessage(null)
            },1500)
          
          }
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
    
      // Call changeImageMobile function here
      useEffect(() => {
        changeImageMobile();
      }, [windowWidth]);
    
      const BannerSlide = React.memo(({ data }) => {
        const { image_url, mobile_img_url, img_title,img_alt_text } = data;
        const title = "Media banner";
        const updatedSrc = windowWidth < 767 ? mobile_img_url : image_url;
    
        useEffect(() => {
          const image = new Image();
          image.onload = () => {
            setLoading(false); // Set loading to false when the image is loaded
          };
          image.src = updatedSrc;
    
          return () => {
            // Clean up the image onload event listener
            image.onload = null;
          };
        }, [updatedSrc]);
    
        // if (loading) {
        //     return <div>Loading...</div>; // Show loading text while loading
        // }
       
    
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
  
      const bannerSlides = useMemo(() => {
        return firstGallery.map((data, index) => (
          <BannerSlide key={index} data={data} />
        ));
      }, [firstGallery]);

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
      

    return (
      <>
        <HeaderLanding />
        {loading ? (
          <Loading />
        ) : isExist === false && loading === false? (<PageNotFound />): (
          <>
            {popupVisible && (
              <div className="popup_video">
                <div className="dv">
                  <div className="cl" onClick={closePopupVideo}>
                    <img src="images/btn_close.svg" alt="close-img" />
                  </div>
                    <ReactPlayer
                        url={videoUrl}
                        playing={popupVisible}
                        controls
                        width="100%"
                        height="100%"
                      />
                  {/* <video
                    ref={videoRef}
                    controls
                    style={{ height: "100%", width: "100%" }}
                  >
                    <source src={videoUrl} type="video/mp4" />
                  </video> */}
                </div>
              </div>
            )}
            {popupVisible}
            <div class="pgProduct landing">
            <div id="topnavpos"></div>
              <section id="topNav" class="topnav" ref={topNavRef}>
                <div
                  className={`mb_ttl ${activesTab ? "active" : ""}`}
                  onClick={handleMenuToggle}
                  id="mb_ttl"
                >
                Cost
                </div>
                <div className={`container ${activesTab ? "active" : ""}`}>
                  <div
                    className={`lk ${activeTab === 1 ? "active" : ""}`}
                    rel={1}
                    onClick={() => handleTabClick(1)}
                  >
                    Cost
                  </div>
                  <div
                    className={`lk ${activeTab === 2 ? "active" : ""}`}
                    rel={2}
                    onClick={() => handleTabClick(2)}
                  >
                    Why Us
                  </div>
                  <div
                    className={`lk ${activeTab === 3 ? "active" : ""}`}
                    rel={3}
                    onClick={() => handleTabClick(3)}
                  >
                    Reviews
                  </div>
                  <div
                    className={`lk ${activeTab === 5 ? "active" : ""}`}
                    rel={5}
                    onClick={() => handleTabClick(5)}
                  >
                    FAQs
                  </div>
                </div>
              </section>
              <section class="topbanner">
              {bannerSlides}
                <div class="container">
                  {/* <div class="tx">You deserve a smile that makes you smile</div> */}
                </div>
                <div id="sec99"></div>
              </section>

              <section class="section sec1">
                <div class={`container position-relative ${showOtpVerifiedLoader ? "overflow-hidden": ""}`} >
                {showOtpVerifiedLoader && <OverlayLoader/>}
                  <form id={formId} onSubmit={handleBookingForm}>
                    {sucessMessage && (
                      <div className="alert alert-success" role="alert">
                        {sucessMessage}
                      </div>
                    )}
                    <div class="title center titles">
                      <h1>
                        Book a <span>Free</span> Teeth Scan
                      </h1>
                    </div>
             
                    <div className="bxs">
                      <div className="name-img1">
                        <img src="/images/frm_name.svg" alt="name-img" />
                      </div>
                      <input
                        className="inp"
                        type="text"
                        placeholder="enter your name *"
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        maxLength={50}
                      />
                    </div>
                    {errors.name && <div className="error">{errors.name}</div>}
                  
                    <div className="bx-ph">
                      <div className="ic">
                        <img src="/images/frm_phone.svg" alt="phone-img"/>
                      </div>
                      <div className="ccs">+91</div>
                      <input
                        className="inp"
                        type="text"
                        placeholder="enter mobile number *"
                        name="phoneNumber"
                        value={formData.phoneNumber}
                        onChange={handleInputChange}
                        maxLength={15}
                      />
                    </div>
                    {errors.phoneNumber && (
                      <div className="error">{errors.phoneNumber}</div>
                    )}

                
                    {!isSubmit && (
                      <>
                        <div className="agrees">
                          <div className="ls">
                            <label className="frm_cnt">
                              <input
                                type="checkbox"
                                name="isConsent2"
                                checked={formData.isConsent2}
                                onClick={handleInputChange}
                              />
                              <span className="checkmark"></span>
                            </label>
                          </div>
                          <div className="rs">
                            I hereby consent to receive calls / messages from
                            Whistle and its partners and override DND settings.
                          </div>
                        </div>
                        {errors.isConsent2 && (
                          <div className="error">{errors.isConsent2}</div>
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
                        className="inp"
                        type="text"
                        placeholder="Enter OTP *"
                        name="otp"
                        value={formData.otp}
                        onChange={handleInputChange}
                        maxLength={6}
                      />
                    </div>
                    {otpMessage && <div className={`otp-message ${otpMessage === "OTP Verification Failed" ? "failed-message" : ""}`}>{otpMessage}</div>}
                    {errors.otp && <div className="error">{errors.otp}</div>}
                    <div className="fd4">
                      You can resend OTP after: 
                       {minutes < 10 ? "0" : ""}
                      {minutes}:{seconds < 10 ? "0" : ""}
                      {seconds}
                      {/* You can resend OTP after : 00:00 */}
                    </div>
                    <div className="fd5">
                      {verified ? (
                        <button 
                        disabled={true} 
                        onClick={handleResendClick}
                        >
                          Resend
                        </button>
                      ) : (
                        <button
                          disabled={timerActive}
                          onClick={handleResendClick}
                        >
                          Resend
                        </button>
                      )}
                      
                      <button
                        disabled={!timerActive}
                        onClick={handleVerifyOtp}
                      >
                        Verify OTP
                      </button>
                    </div>
                    <div className="agrees">
                      <div className="ls">
                        <label className="frm_cnt">
                          <input
                            type="checkbox"
                            name="isConsent2"
                            checked={formData.isConsent2}
                            onClick={handleInputChange}
                          />
                          <span className="checkmark"></span>
                        </label>
                      </div>
                      <div className="rs">
                        I hereby consent to receive calls / messages from
                        Whistle and its partners and override DND settings.
                      </div>
                    </div>
                    {errors.isConsent2 && (
                      <div className="error">{errors.isConsent2}</div>
                    )}
                      </>
                    )}
                  </form>
                </div>
              </section>
              <section class="section sec20">
                <div class="container">
                  <div class="dv">
                    <div class="t1">Free Teeth Scan</div>
                    <div>at home by Dentists</div>
                  </div>
                  <div class="dv">
                    <div class="t1">Free Consultation</div>
                    <div>by our expert orthodontist</div>
                  </div>
                  <div class="dv">
                    <div class="t1">Easy EMI Options</div>
                    <div>Easy No Cost EMI Available</div>
                  </div>
                  <div  id="sec1" class="dv">
                    <div class="t1">PAN India Presence</div>
                    <div>450+ Clove Dental Partner Clinics</div>
                  </div>
                </div>
              </section>

              <section  class="section sec2">
                <div class="container">
                  <div class="title">
                    <h2>
                      Achieve your <span>dream smile</span> discreetly and
                      effortlessly
                    </h2>
                  </div>
                  <div  class="fd">
                    <div class="item fd_item">
                      <div class="t1">{productsData[0]?.name}</div>
                      <div class="t2">{productsData[0]?.description}</div>
                      <div class="pr">
                        {productsData[0]?.old_price !== null ? (
                          <div className="t5">
                            Was {formatPrice(productsData[0]?.old_price)}
                          </div>
                        ) : (
                          <></>
                        )}
                        <div class="t6">
                          {" "}
                          Now {formatPrice(productsData[0]?.current_price)}
                        </div>
                      </div>
                      <div
                        dangerouslySetInnerHTML={{
                          __html: productsData[0]?.plan_details,
                        }}
                      />
                      {/* <div class="li">Offer valid for a limited time</div>
                      <div class="li">Easy financing options</div> */}
                      <div class="lks">
                        <div
                          className="btn_1"
                          // onClick={() => openBookingPopup(productsData[0])}
                          onClick={() => handleTabClick(99)}
                        >
                          Get a Callback
                        </div>
                        <div
                          className="btn_1"
                          onClick={() => openDetailsPopup(productsData[0])}
                        >
                          Learn More
                        </div>
                      </div>
                    </div>
                    <div  class="fd_item">
                      <div class="t4">
                        Hurry! Special offer pricing ends soon.
                      </div>
                      <div  class="clear t2">
                        With Whistle Aligners, you are assured that your smile
                        journey will not only be beautiful but also accompanied
                        at every step by an orthodontist
                        <br />
                        <br />
                        Plus, you will be assured of the quality of materials
                        and complete transparency in prices.
                      </div>
                      
                    </div>
                  </div>
                </div>
                <div id="sec2"></div>
              </section>

              <section  class="section sec3 whyChooseWhistle">
                <div class="container">
                  <div class="title">
                    <h2>
                        Why choose 
                        <span> whistle?</span>
                      </h2>
                    {/* <h2
                      dangerouslySetInnerHTML={{
                        __html: productCategoryData?.sec4_why_head,
                      }}
                    />
                    <h3>{productCategoryData?.sec4_why_subhead} </h3> */}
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
                        slidesPerView: 4,
                        spaceBetween: 20,
                      },
                    }}
                    className="mySwiper"
                  >
                    {galleryData
                      .filter((item) => item.gallery_category_id === 47)
                      .map((gallery, index) => (
                        <SwiperSlide key={index}>
                          <div className="item">
                            <div className="bx">
                              <div className="t1">{gallery.title}</div>
                              <div className="clearfix"></div>
                              <div className="ct new-ct">
                                <div className="pc">
                                  <img
                                    src={gallery?.image_url}
                                    alt={gallery?.img_alt_text}
                                    title={gallery?.img_title}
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
              </section>

              <section class="section sec4">
                <div class="container clearfix">
                  <div class="title">
                    <h2>
                      Simplicity From
                      <span> Start </span> TO <span> FINISH </span>
                      </h2>
                    {/* <h2
                      dangerouslySetInnerHTML={{
                        __html: productCategoryData?.sec5_how_head,
                      }}
                    />
                    <h3>{productCategoryData?.sec5_how_subhead} </h3> */}
                  </div>
                  <div class="rt">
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
                          slidesPerView: 4,
                          spaceBetween: 30,
                        },
                      }}
                      className="mySwiper"
                    >
                      {galleryData
                        .filter((item) => item.gallery_category_id === 48)
                        .map((gallery, index) => (
                          <SwiperSlide key={index}>
                            <div className="item">
                              <div className="dv">
                                <div className="pc">
                                <div  className="play"  onClick={() => openPopupVideo(gallery.video_url)}>
                                  <img
                                    src={gallery?.image_url}
                                    alt={gallery?.img_alt_text}
                                    title={gallery?.img_title}
                                  />
                                   </div>
                                </div>
                                <div className="tx">
                                  <div className="t1">{gallery.title}</div>
                                  <div className="t2">
                                    {gallery.description}
                                  </div>
                                </div>
                              </div>
                            </div>
                          </SwiperSlide>
                        ))}
                    </Swiper>
                  </div>
                  <div id="sec3"></div>
                </div> 
              </section>
              <section  class="hp_sec4">
                <div class="container">
                  <div class="title">
                  <h2>Happy <span>Smilers!</span></h2>
                    {/* <h2
                      dangerouslySetInnerHTML={{
                        __html: productCategoryData?.sec6_monial_head,
                      }}
                    />
                    <h3>{productCategoryData?.sec6_monial_subhead} </h3> */}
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
                          spaceBetween: 20,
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
                              <img src="images/grad.png"  alt="grad-img"/>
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
                  <div id="sec5"></div>
                </div> 
              </section>
              <Faq faqCategoryId={2} sectionId="sec4"/>
            </div>
            <div class="botbar">
                  <div class="bb_lt">
                      <div class="bb_t1">Call to Book a Free Teeth Scan</div>
                      <div class="bb_t2">at Home or at your nearest Clove Dental Clinic</div>
                  </div>
                  <div class="bb_rt">
                      <a href={`tel:${phoneNumbers}`} class="bb_lk">Call to Book a Free Teeth Scan</a>
                  </div>
              </div>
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
                      <img src="/images/pop_pic4.jpg" alt="pop-img"/>
                    </div>
                    <div className="t1">{selectedProduct.name}</div>
                    <div className="t2">{selectedProduct.description}</div>
                    <div className="t3">Treatment Duration</div>
                    <div className="t4">
                      {selectedProduct.treatment_duration} (avg.)
                    </div>
                    <div className="clear"></div>
                    <div
                      onClick={() =>closeDetailsPopup()}
                      className="btn_1"
                      style={{ cursor: "pointer" }}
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
        <FooterLanding />
      </>
    );
}

export default WithMindExpressionScript (LandingPage)