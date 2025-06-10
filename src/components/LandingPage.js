import React ,{useState,useEffect,useRef} from "react";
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


const LandingPage = ()=> {
    const [loading, setLoading] = useState(false);
    const [productsData, setProductsData] = useState([]);
    const [selectedProduct, setSelectedProduct] = useState(null);
    const [productCategoryData, setProductCategoryData] = useState([]);
    const [detailsPopupVisible, setDetailsPopupVisible] = useState(false);
    const [thirdGallery, setThirdGallery] = useState([]);
    const [videoUrl, setVideoUrl] = useState(null);
    const [popupVisible, setPopupVisible] = useState(false);
    const videoRef = useRef(null);
    const topNavRef = useRef(null);
    const [activesTab, setActivesTab] = useState(false);
    const [activeTab, setActiveTab] = useState('1');
    const [galleryData, setGalleryData] = useState([]);
    const [captcha, setCaptcha] = useState(null);
    const[loadings,setLoadings] =useState(false) 
    const [formData, setFormData] = useState({
        name: '',
        phoneNumber: '',
        captcha: '',
        isConsent1: false, 
        isConsent2: false, 

    });
    const [sucessMessage, setSucessMessage] = useState(null);
    const [errors, setErrors] = useState({});
    const errorRef = useRef(null); // Create a ref for the input with an error
    const [agreeChecked, setAgreeChecked] = useState(false); // State for checkbox
    const navigate = useNavigate();
    

    const [formId, setFormId] = useState('');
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
    const urlParams = new URLSearchParams(window.location.search);
  const utmCampaign = urlParams.get('utm_campaign');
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
        generateNumericCaptcha();
        generateFormId();
        isCampaignExist();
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
        let  { name, value, checked } = event.target;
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

        setFormData({ ...formData, [name]: (name === "isConsent1" || name === "isConsent2") ? checked :value });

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
          }
           else {
            setErrors((prevErrors) => ({
              ...prevErrors,
              [name]: "Phone number is required",
            }));
          }
        } else if (name === "captcha") {
          if (!value.trim()) {
          
            setErrors((prevErrors) => ({
              ...prevErrors,
              [name]: "Captcha is required", 
            }));
          } else if (value.trim() !== captcha) {
          
            setErrors((prevErrors) => ({
              ...prevErrors,
              [name]: "Captcha does not match",
            }));
          } else {
         
            setErrors((prevErrors) => ({
              ...prevErrors,
              [name]: "", 
            }));
          }
        } else if (name === "isConsent1") {
         
          if (!checked) {
            setErrors((prevErrors) => ({
              ...prevErrors,
              [name]: "Please confirm that you are not a robot", 
            }));
          } else {
            setErrors((prevErrors) => ({
              ...prevErrors,
              [name]: "", 
            }));
          }
        }else if (name === "isConsent2") {
         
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


        if (!formData.captcha.trim()) {
            newErrors.captcha = 'Captcha is required';
        } else if (formData.captcha !== captcha) {
            newErrors.captcha = 'Captcha not match';
        }

        // Validate Checkbox 1
        if (!formData.isConsent1) {
            newErrors.isConsent1 = 'Please confirm that you are not a robot';
        }
        if (!formData.isConsent2) {
            newErrors.isConsent2 = 'You must agree to the terms';
        }
        // // Validate Checkbox 2
        // if (!formData.checkbox2) {
        //     newErrors.checkbox2 = 'Checkbox is required';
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
              setLoadings(true)
              setErrors(newErrors)
          }

            // Extract parameters from URL
            const urlParams = new URLSearchParams(window.location.search);
            const utmSource = urlParams.get('utm_source');
            const utmMedium = urlParams.get('utm_medium');
            const utmCampaign = urlParams.get('utm_campaign');
            const gadSource = urlParams.get('gad_source');
            const gclid = urlParams.get('gclid');
            const utmTerm = urlParams.get('utm_term');
            // Perform API call to submit form data
            const bookingResult = await axios({
                method: "post",
                url: `${process.env.REACT_APP_API_URL}addCampaignBooking`,
                headers: {
                    "Content-Type": "application/json",
                },
                data: {
                    name: formData.name,
                    mobile: formData.phoneNumber,
                    // dnd_override_status: agreeChecked,
                    utm_source: utmSource,
                    utm_medium: utmMedium,
                    utm_campaign: utmCampaign,
                    gad_source: gadSource,
                    gclid: gclid,
                    utm_term : utmTerm,
                    verify_user: formData.captcha,
                    form_type: 'landing_page',
                    corrpoate : null,
                    form_id: formId,
                },
            });
    
            if (bookingResult.status === 201) {
                setSucessMessage('Booking Data has been successfully added');
                setTimeout(() => {
                    navigate('/thank-you') 
                    setSucessMessage(null);
                }, 1000);
                setFormData({
                    name: '',
                    phoneNumber: '',
                    captcha: '',
                });
                setCaptcha('');
                setLoadings(false);
            } else {
                console.error('Failed to submit form: ', bookingResult.status);
                setSucessMessage('Booking Data has been successfully added');
                setTimeout(() => {
                    navigate('/thank-you') 
                    setSucessMessage(null);
                }, 1000);
                setLoadings(false); 
            }
        } catch (error) {
          setSucessMessage('Booking Data has been successfully added');
          setTimeout(() => {
              navigate('/thank-you') 
              setSucessMessage(null);
          }, 1000);
            console.error('Error submitting form: ', error);
            setLoadings(false);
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
                axios.get(`${process.env.REACT_APP_API_URL}cms`) ]);
                const cmsData = cmsResponse.data.data.filter(
                  (item) => item.slug === 'careers'
                );
                setCms(cmsData);
                const thirdGallery = galleryResponse.data.data.filter(item => item.gallery_category_id === 32);
                const urlParams = new URLSearchParams(window.location.search);
                const isTestSource = urlParams.get('utm_source') === 'test';
                const itemId = isTestSource ? 163 : 163;

                const firstGallery = galleryResponse.data.data.filter((item) => item.id === itemId);

                {/*const firstGallery = galleryResponse.data.data.filter((item) => item.id === 163);*/}
                setProductsData(productListingResponse.data.data);
                setFirstGallery(firstGallery);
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
        handleTabClick(99)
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
        const { image_url, mobile_img_url, img_title,img_alt_text} = data;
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
      const memoizedFirstGallery = React.useMemo(() => {
        return firstGallery.map((data, index) => (
          <BannerSlide key={index} data={data} />
        ));
      }, [firstGallery]);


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
                </div>
              </div>
            )}
            {popupVisible}
            <div>

            </div>
            <div class="pgProduct landing ">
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
              <section  class="topbanner lp1">
                
                
              {memoizedFirstGallery}
                
                <div class="container">
                  {/* <div class="tx">You deserve a smile that makes you smile</div> */}
                </div>
                
              </section>

              <div id="sec99"></div>
              <section class="section sec1">
            
                <div className={`container position-relative ${loadings ? "overflow-hidden": ""}`}  >
                  
                  {loadings && <OverlayLoader/>}

                  <form id={formId} onSubmit={handleBookingForm}>
                  {sucessMessage && (
                        <div className="alert alert-success" role="alert">
                          {sucessMessage}
                        </div>
                      )}
                    <div class="title center titles">
                      <h1>
                        Book <span>Free</span> Orthodontist Consultation
                      </h1>
                    </div>
                    {/* Name Input */}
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
                    {/* Phone Number Input */}
                    <div className="bx-ph">
                      <div className="ic">
                        <img src="/images/frm_phone.svg" alt="phone-img" />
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
                    {/* Captcha Input */}
                    <div className="captchas">
                      <div className="bx-captchas">
                        <input
                          className="inp"
                          type="text"
                          placeholder="Captcha"
                          name="captcha"
                          maxLength={6}
                          value={formData.captcha}
                          onChange={handleInputChange}
                        />
                      </div>

                      <img
                        className=" bx-captchas-img refreshCapatcha"
                        onClick={generateNumericCaptcha}
                        src="/images/frm_refresh.svg"
                        alt="capatcha-img"
                      />
                      <div className="bx-captchas-lbl no-select" >{captcha}</div>
                    </div>
                    {errors.captcha && (
                      <div className="error">{errors.captcha}</div>
                    )}

                    {/* Checkbox 1 */}
                    <div className="agrees">
                      <div className="ls">
                        <label className="frm_cnt">
                          <input
                            type="checkbox"
                            name="isConsent1"
                            checked={formData.isConsent1}
                            onClick={handleInputChange}
                          />
                          <span className="checkmark"></span>
                        </label>
                      </div>
                      <div className="rs">I am not a Robot</div>
                    </div>

                    {/* Checkbox 2 */}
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
                    {errors.isConsent1 && (
                      <div className="error" >
                        {errors.isConsent1 }
                      </div>
                    ) }
                    
                    {errors.isConsent2 && (
                      <div className="error">
                        {errors.isConsent2 }
                      </div>
                    ) }
                    {/* {(errors.isConsent1 || errors.isConsent2) && (
                      <div className="error">
                        {errors.isConsent1 || errors.isConsent2}
                      </div>
                    )} */}
                    {/* Submit Button */}
                    <button type="submit">Book Now</button>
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
                  <div id="sec1" class="dv">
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
                  <div class="fd">
                    <div class="item fd_item">
                      <div class="t1">{productsData[0]?.name}</div>
                      <div class="t2">{productsData[0]?.description}</div>
                      <div class="pr">
                        {productsData[0]?.old_price !== null ? (
                          <div className="t5">
                            MRP ₹87,400{/*formatPrice(productsData[0]?.old_price) */}
                          </div>
                        ) : (
                          <></>
                        )}
                        <div class="t6">
                          {" "}
                          Offer Price ₹69,999{/*formatPrice(productsData[0]?.current_price)*/}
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
                    /> */}
                    {/* <h3>{productCategoryData?.sec4_why_subhead} </h3> */}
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

              <section  class="section sec4">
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
                    /> */}
                    {/* <h3>{productCategoryData?.sec5_how_subhead} </h3> */}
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
                        .filter((item) => item.gallery_category_id === 35)
                        .map((gallery, index) => (
                          <SwiperSlide key={index}>
                            <div className="item">
                              <div className="dv">
                                <div className="pc">
                                {/* <div  className="play" onClick={() => openPopupVideo(gallery.video_url)}> */}
                                <div className="play">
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
                  <div id="sec5"></div>
                </div>
              </section>
              <Faq faqCategoryId={2} sectionId="sec4" />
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
                      <img src="/images/pop_pic4.jpg" 
                      alt="pop-img"
                      />
                    </div>
                    <div className="t1">{selectedProduct.name}</div>
                    <div className="t2">{selectedProduct.description}</div>
                    <div className="t3">Treatment Duration</div>
                    <div className="t4">
                      {selectedProduct.treatment_duration} (avg.)
                    </div>
                    <div className="clear"></div>
                    <div  style={{ cursor: "pointer" }} onClick={() =>closeDetailsPopup()} className="btn_1">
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
        {/* <FooterLanding /> */}
      </>
    );
}

export default WithMindExpressionScript (LandingPage)