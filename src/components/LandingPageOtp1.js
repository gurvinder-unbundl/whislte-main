import React ,{useState,useEffect,useRef} from "react";
import axios from "axios";
import Header  from "./layouts/Header";
import Footer from "./layouts/Footer";
import Loading from "./Loading";
import { Link, useParams } from 'react-router-dom';
import Faq from "./Faq";
import { useNavigate
} from 'react-router-dom';
import { Swiper, SwiperSlide } from 'swiper/react';
// Import Swiper styles
import 'swiper/css';
import 'swiper/css/effect-fade';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import 'swiper/css/autoplay';
import LandingPageOtpVerify from "./LandingPageOtpVerify";
import { OverlayLoader } from "./OverlayLoader";


export default function LandingPage(){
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
        generateNumericCaptcha();
        generateFormId();
    }, []);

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
        // console.log('secElem:', secElem);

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
            // console.log("form submit")
          
            const urlParams = new URLSearchParams(window.location.search);
            const utmSource = urlParams.get('utm_source');
            const utmMedium = urlParams.get('utm_medium');
            const utmCampaign = urlParams.get('utm_campaign');
            const gadSource = urlParams.get('gad_source');
            const gclid = urlParams.get('gclid');
            const utmTerm = urlParams.get('utm_term');
            // Perform API call to submit form data
           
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
          
      
          //   const bookingResult = await axios({
          //     method: "post",
          //     url: `${process.env.REACT_APP_API_URL}addCampaignBooking`,
          //     headers: {
          //         "Content-Type": "application/json",
          //     },
          //     data: {
          //         name: formData.name,
          //         mobile: formData.phoneNumber,
          //         // dnd_override_status: agreeChecked,
          //         // utm_source: utmSource,
          //         utm_source: "google",
          //         // utm_medium: utmMedium,
          //         utm_medium: "search",
          //         // utm_campaign: utmCampaign,
          //         utm_campaign: "gd_delhincr_brand_search_north_phrase",
          //         // gad_source: gadSource,
          //         gad_source: "1",
          //         // gclid: gclid,
          //         gclid:"CjwKCAjwkuqvBhAQEiwA65XxQJgWLVcuzjjE2jkpjppuJmv3ja9GnuQcdqNJKo1fcwQ0EXsEJ5vR_hoCQJEQAvD_BwE",

          //         verify_user: otpResult?.data?.data?.otp,
          //         form_type: 'landing_page',
          //         corrpoate : null,
          //         form_id: formId,
          //     },
          // });
          // bookingResult();
    
            if (otpResult.status === 201) {
                // Handle success scenario
             
            
                axios({
                  method: "post",
                  url: `${process.env.REACT_APP_API_URL}addCampaignBooking`,
                  headers: {
                      "Content-Type": "application/json",
                  },
                  data: {
                      name: formData.name,
                      mobile: formData.phoneNumber,

                      utm_source: utmSource,
                      // utm_source: "google",

                      // utm_medium: "search",
                      utm_medium: utmMedium,

                      // utm_campaign: "gd_delhincr_brand_search_north_phrase",
                      utm_campaign: utmCampaign,

                      gad_source: gadSource,
                      // gad_source: "1",

                      // gclid: "CjwKCAjwkuqvBhAQEiwA65XxQJgWLVcuzjjE2jkpjppuJmv3ja9GnuQcdqNJKo1fcwQ0EXsEJ5vR_hoCQJEQAvD_BwE",
                      gclid: gclid,
                      utm_term : utmTerm,
                      verify_user: otpResult?.data?.data?.otp,
                      form_type: 'landing_page',
                      corrpoate: null,
                      form_id: formId,
                  },
              }).catch((error) => {
                  console.error("Errro in Posting ")
              });
                setShowOtpVerifiedLoader(false)
                setSucessMessage('OTP request sent successfully');
                setOtp(otpResult.data?.data?.otp);

                // console.log("line251", otpResult.data?.data?.otp)
                setIsSubmit(true);
                setTimeout(() => {
                  setSucessMessage(null);
              }, 1000);
                
                setCaptcha('');
                // setLoadings(false);

            } else {            
              // setLoadings(false); 
              // setSucessMessage("OTP Sending Failed")
              // setTimeout(()=>{
              // setShowOtpVerifiedLoader(false)
              // setIsSubmit(false);
              // setSucessMessage(null)
              // },2000)
              setShowOtpVerifiedLoader(false)
              setSucessMessage('OTP send request Denied');
              setTimeout(() => {
                setSucessMessage(null);
            }, 1000);
              setIsSubmit(true);
              console.error('Failed to submit form: ', otpResult.status);
            }
        } catch (error) {
          // setLoadings(false); 
          setShowOtpVerifiedLoader(false)
          setIsSubmit(true);
          setSucessMessage('OTP send request Denied');
          setTimeout(() => {
            setSucessMessage(null);
        }, 1000);
          console.error('Error submitting form: ', error);
        }
    };

    const getcityList = async () => {
      try {
          const result = await axios.get(`${process.env.REACT_APP_API_URL}location`);
          const data = result.data.data;
          setCityList(data);

      } catch (error) {
      } finally {

      }

  }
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
            const [productListingResponse,galleryResponse,productCategoryResponse] = await Promise.all([
                axios.get(`${process.env.REACT_APP_API_URL}productsListingByCatgeory/aligners`),
                axios.get(`${process.env.REACT_APP_API_URL}gallery`),
                axios.get(`${process.env.REACT_APP_API_URL}categoryDataBySlug/aligners`) ]);
                const thirdGallery = galleryResponse.data.data.filter(item => item.gallery_category_id === 32);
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

    function generateNumericCaptcha() {
        const charset = "0123456789";
        const captchaLength = 6; 
        let generatedCaptcha = "";

        for (let i = 0; i < captchaLength; i++) {
            const randomIndex = Math.floor(Math.random() * charset.length);
            generatedCaptcha += charset[randomIndex];
        }
        setCaptcha(generatedCaptcha);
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
    };

    const openBookingPopup = (data) => {
        setSelectedProduct(data);
        generateNumericCaptcha();
        getcityList();
        setErrors({});
        setDetailsPopupVisible(false);
        setBookingPopupVisible(true);
        document.body.classList.add('modal-open');

    };

    const closeBookingPopup = () => {
        setBookingPopupVisible(false);
        document.body.classList.remove('modal-open');
    };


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

        const handleVerifyOtp = (event) => {
          event.preventDefault()
          
          if (!formData.otp.trim()) {
            setErrors((prevErrors) => ({
              ...prevErrors,
              otp: 'OTP is required',
            }));
            return; // Stop verification if OTP is empty
          } else {
            setShowOtpVerifiedLoader(true)
          }
          
          // setLoadings(true)
          if (enteredOtp ===  otp) {
            console.log("Otp verified")
            // setLoadings(false)
            setVerificationResult('OTP Verified');
            setTimer(0)
            setTimeout(() => {
              setVerified(true)
              setTimerActive(false);
              navigate('/thank-you')
              setShowOtpVerifiedLoader(false)
            }, 2000)
             
          } else {
            setSucessMessage("OTP Verification Failed")
            setTimeout(() => {
              setVerificationResult('OTP Verification Failed');
              setShowOtpVerifiedLoader(false) 
              setSucessMessage(null)
              // navigate('/thank-you') 
            }, 2000)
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
                return prevTimer - 1; 
              }
            });
          }, 1000);
        
          // Cleanup function to clear the interval when component unmounts or when isSubmit changes
          return () => clearInterval(intervalId);
        }, [isSubmit,timerActive]);
        
        const minutes = Math.floor(timer / 60);
        const seconds = timer % 60;

        const handleResendClick = async (event) => {
          event.preventDefault();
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
              // console.log('OTP resent successfully:', resendResult.data);
              setOtp(resendResult.data?.data?.otp);
              // console.log('New OTP:', resendResult.data?.data?.otp); 
              setTimer(120); 
              // console.log('Timer reset to 30 seconds');
              setTimerActive(true); 
              // console.log('Timer active state set to true');
    
            } else {
              console.error('Failed to resend OTP: ', resendResult.status);
            }
          } catch (error) {
            console.error('Error resending OTP: ', error);
          }
        };

    return (
      <>
        <Header />
        {loading ? (
          <Loading />
        ) : (
          <>
            {popupVisible && (
              <div className="popup_video">
                <div className="dv">
                  <div className="cl" onClick={closePopupVideo}>
                    <img src="images/btn_close.svg" alt="close" />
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
            <div class="pgProduct landing">
              <section class="topbanner">
                <div class="pc">
                  <img src="images/aligner_banner.jpg" />
                </div>
                <div class="container">
                  <div class="tx">You deserve a smile that makes you smile</div>
                </div>
              </section>
              <div id="topnavpos"></div>
              <section id="topNav" class="topnav" ref={topNavRef}>
                <div
                  className={`mb_ttl ${activesTab ? "active" : ""}`}
                  onClick={handleMenuToggle}
                  id="mb_ttl"
                >
                  Section 1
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
                    className={`lk ${activeTab === 4 ? "active" : ""}`}
                    rel={4}
                    onClick={() => handleTabClick(4)}
                  >
                    FAQs
                  </div>
                </div>
              </section>
              <section class="section sec1">
                <div class={`container position-relative ${showOtpVerifiedLoader ? "overflow-hidden": ""}`}  id="sec99">
                {showOtpVerifiedLoader && <OverlayLoader/>}
                  <form id={formId} onSubmit={handleBookingForm}>
                    {sucessMessage && (
                      <div className="alert alert-success" role="alert">
                        {sucessMessage}
                      </div>
                    )}
                    <div class="title center titles">
                      <h2>
                        Book a <span>Free</span> Teeth Scan
                      </h2>
                    </div>
                    {/* Name Input */}
                    <div className="bxs">
                      <div className="ic">
                        <img src="/images/frm_name.svg" />
                      </div>
                      <input
                        className="inp"
                        type="text"
                        placeholder="enter your name *"
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                      />
                    </div>
                    {errors.name && <div className="error">{errors.name}</div>}
                    {/* Phone Number Input */}
                    <div className="bx-ph">
                      <div className="ic">
                        <img src="/images/frm_phone.svg" />
                      </div>
                      <div className="ccs">+91</div>
                      <input
                        className="inp"
                        type="text"
                        placeholder="enter mobile number *"
                        name="phoneNumber"
                        value={formData.phoneNumber}
                        onChange={handleInputChange}
                      />
                    </div>
                    {errors.phoneNumber && (
                      <div className="error">{errors.phoneNumber}</div>
                    )}

                    {/* Checkbox 2 */}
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
                        {/* Submit Button */}
                        <button type="submit">Send OTP</button>
                      </>
                    )}
                    {isSubmit && (
                      <>
                      <div className="bxs">
                      <div className="ic">
                        {/* <img src="/images/frm_name.svg" /> */}
                      </div>
                      <input
                        className="inp"
                        type="text"
                        placeholder="Enter OTP *"
                        name="otp"
                        value={formData.otp}
                        onChange={handleInputChange}
                      />
                    </div>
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
                  <div class="dv">
                    <div class="t1">PAN India Presence</div>
                    <div>450+ Clove Dental Partner Clinics</div>
                  </div>
                </div>
              </section>
              <section id="sec1" class="section sec2">
                <div class="container">
                  <div class="title">
                    <h2>
                      Achieve your <span>dream smile</span> discreetly and
                      effortlessly
                    </h2>
                  </div>
                  <div class="fd">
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
                        <Link
                          className="btn_1"
                          // onClick={() => openBookingPopup(productsData[0])}
                          onClick={() => handleTabClick(99)}
                        >
                          Get a Callback
                        </Link>
                        <Link
                          className="btn_1"
                          onClick={() => openDetailsPopup(productsData[0])}
                        >
                          Learn More
                        </Link>
                      </div>
                    </div>
                    <div class="fd_item">
                      <div class="t4">
                        Hurry! Special offer pricing ends soon.
                      </div>
                      <div class="clear t2">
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
              </section>
              <section id="sec2" class="section sec3">
                <div class="container">
                  <div class="title">
                    <h2
                      dangerouslySetInnerHTML={{
                        __html: productCategoryData?.sec4_why_head,
                      }}
                    />
                    <h3>{productCategoryData?.sec4_why_subhead} </h3>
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
                      .filter((item) => item.gallery_category_id === 34)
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
                                    alt={gallery.title}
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
                    <h2
                      dangerouslySetInnerHTML={{
                        __html: productCategoryData?.sec5_how_head,
                      }}
                    />
                    <h3>{productCategoryData?.sec5_how_subhead} </h3>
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
                          slidesPerView: 3.5,
                          spaceBetween: 30,
                        },
                      }}
                      className="mySwiper"
                    >
                      {galleryData
                        .filter((item) => item.gallery_category_id === 35)
                        .map((gallery, index) => (
                          <SwiperSlide key={index}>
                            <div className="item">
                              <div className="dv">
                                <div className="pc">
                                  <img
                                    src={gallery.image_url}
                                    alt={gallery.title}
                                  />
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
                </div>
              </section>
              <section id="sec3" class="hp_sec4">
                <div class="container">
                  <div class="title">
                    <h2
                      dangerouslySetInnerHTML={{
                        __html: productCategoryData?.sec6_monial_head,
                      }}
                    />
                    <h3>{productCategoryData?.sec6_monial_subhead} </h3>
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
                              <img src={data.mobile_img_url} alt={data.title} />
                            </div>
                            <div className="grad">
                              <img src="images/grad.png" />
                            </div>
                            <div
                              className="play"
                              onClick={() => openPopupVideo(data.image_url)}
                            >
                              <img src="images/btn_play.svg" />
                            </div>
                            <div className="tx">
                              <div>{data.title}</div>
                              <div>{data.description}</div>
                            </div>
                          </div>
                        </SwiperSlide>
                      ))}
                      {/* <SwiperSlide>
                      <div class="item">
                        <div class="dv">
                          <div class="pc">
                            <img src="images/pro_pic6.jpg" />
                          </div>
                          <div class="play">
                            <img src="images/ic_play2.svg" />
                          </div>
                        </div>
                        <div class="tx">
                          <div class="l">Rahul Kadam</div>
                          <div class="r">
                            <div class="t1">News Reporter</div>
                            <div class="t2">Happy Smiler</div>
                          </div>
                        </div>
                      </div>
                    </SwiperSlide>
                    <SwiperSlide>
                      <div class="item">
                        <div class="dv">
                          <div class="pc">
                            <img src="images/pro_pic7.jpg" />
                          </div>
                          <div class="play">
                            <img src="images/ic_play2.svg" />
                          </div>
                        </div>
                        <div class="tx">
                          <div class="l">Rahul Kadam</div>
                          <div class="r">
                            <div class="t1">News Reporter</div>
                            <div class="t2">Happy Smiler</div>
                          </div>
                        </div>
                      </div>
                    </SwiperSlide>
                    <SwiperSlide>
                      <div class="item">
                        <div class="dv">
                          <div class="pc">
                            <img src="images/pro_pic6.jpg" />
                          </div>
                          <div class="play">
                            <img src="images/ic_play2.svg" />
                          </div>
                        </div>
                        <div class="tx">
                          <div class="l">Rahul Kadam</div>
                          <div class="r">
                            <div class="t1">News Reporter</div>
                            <div class="t2">Happy Smiler</div>
                          </div>
                        </div>
                      </div>
                    </SwiperSlide>
                    <SwiperSlide>
                      <div class="item">
                        <div class="dv">
                          <div class="pc">
                            <img src="images/pro_pic6.jpg" />
                          </div>
                          <div class="play">
                            <img src="images/ic_play2.svg" />
                          </div>
                        </div>
                        <div class="tx">
                          <div class="l">Rahul Kadam</div>
                          <div class="r">
                            <div class="t1">News Reporter</div>
                            <div class="t2">Happy Smiler</div>
                          </div>
                        </div>
                      </div>
                    </SwiperSlide> */}
                    </Swiper>
                  </div>
                </div>
              </section>
              <Faq faqCategoryId={2} sectionId="sec4" />
            </div>
            {bookingPopupVisible && (
              <div className="popup_call">
                <div className="ct">
                  <div className="cl">
                    <img
                      onClick={closeBookingPopup}
                      src="/images/frm_close.svg"
                    />
                  </div>
                  <div className="lt"></div>
                  <div
                    className={`rt position-relative ${
                      loadings ? "overflow-hidden" : ""
                    }`}
                  >
                    {loadings && <OverlayLoader />}
                    <form onSubmit={handleBookingForm}>
                      {sucessMessage && (
                        <div className="alert alert-success" role="alert">
                          {sucessMessage}
                        </div>
                      )}

                      <div className="t1">
                        <span>Your smile</span> transformation starts with a
                        scan
                      </div>
                      <div className="t2">
                        <span>Book a Free</span> 3D Scan & Ortho Consult at{" "}
                        <span>Home or a Clove Clinic</span>
                      </div>
                      <div className="bx">
                        <div className="ic">
                          <img src="/images/frm_name.svg" />
                        </div>
                        <input
                          className="inp"
                          type="text"
                          placeholder="enter your name *"
                          name="name"
                          value={formData.name}
                          onChange={handleInputChange}
                          ref={errors.name ? errorRef : null}
                        />
                      </div>
                      {errors.name && (
                        <div className="error">{errors.name}</div>
                      )}

                      <div className="bx ph">
                        <div className="ic">
                          <img src="/images/frm_phone.svg" />
                        </div>
                        <div className="cc">+91</div>
                        <input
                          className="inp"
                          type="text"
                          placeholder="enter mobile number *"
                          name="phoneNumber"
                          value={formData.phoneNumber}
                          onChange={handleInputChange}
                        />
                      </div>
                      {errors.phoneNumber && (
                        <div className="error">{errors.phoneNumber}</div>
                      )}

                      <div className="bx">
                        <div className="ic">
                          <img src="/images/frm_city.svg" />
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
                      {errors.city && (
                        <div className="error">{errors.city}</div>
                      )}

                      <div className="captcha">
                        <div className="bx">
                          <input
                            className="inp"
                            type="text"
                            placeholder="Captcha"
                            name="captcha"
                            value={formData.captcha}
                            onChange={handleInputChange}
                            maxLength={6}
                          />
                        </div>

                        <img
                          className="pc refreshCapatcha"
                          onClick={generateNumericCaptcha}
                          src="/images/frm_refresh.svg"
                        />
                        <div className="lbl">{captcha}</div>
                      </div>
                      {errors.captcha && (
                        <div className="error">{errors.captcha}</div>
                      )}
                      <div className="agree">
                        <div className="l">
                          <label className="frm_cnt">
                            <input
                              type="checkbox"
                              name="isConsent"
                              checked={formData.isConsent}
                              onClick={handleInputChange}
                              // onChange={handleCheckboxChange}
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
                      <button type="submit">Submit</button>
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
                    />
                  </div>
                  <div className="lt">
                    <div className="pc">
                      <img src="/images/pop_pic4.jpg" />
                    </div>
                    <div className="t1">{selectedProduct.name}</div>
                    <div className="t2">{selectedProduct.description}</div>
                    <div className="t3">Treatment Duration</div>
                    <div className="t4">
                      {selectedProduct.treatment_duration} (avg.)
                    </div>
                    <div className="clear"></div>
                    <Link
                      onClick={() => openBookingPopup(selectedProduct)}
                      className="btn_1"
                    >
                      Book Now
                    </Link>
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
}