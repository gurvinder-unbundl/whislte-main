import Header from "./layouts/Header";
import Footer from "./layouts/Footer";
import PageNotFound from "./PageNotFound";

import Loading from "./Loading";
import axios from "axios";

import React, { useEffect, useState, useRef } from 'react';
import { Link, useParams,useNavigate } from 'react-router-dom'


import { Swiper, SwiperSlide } from 'swiper/react';

import StarRatings from 'react-star-ratings';
import { OverlayLoader } from "./OverlayLoader";


// Import Swiper styles
import 'swiper/css';
import 'swiper/css/effect-fade';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import 'swiper/css/autoplay';
// import required modules

import Faq from './Faq'; // Import the Popup component
import MetaTags from "./MetaTags";


const Product = () => {
    const { slug } = useParams(); // Access the id parameter from the URL
    const navigate = useNavigate();
    const [loading, setLoading] = useState(true);
    const[loadings,setLoadings] =useState(false) 

    const [bookingPopupVisible, setBookingPopupVisible] = useState(false);
    const [detailsPopupVisible, setDetailsPopupVisible] = useState(false);
    const [activeTab, setActiveTab] = useState('1');
    const [productsData, setProductsData] = useState([]);
    const [productSectionData, setProductSectionData] = useState([]);
    const [productTreatmentData, setProductTreatmentData] = useState([]);
    const [productCategoryData, setProductCategoryData] = useState([]);
    const [thirdGallery, setThirdGallery] = useState([]);

    const [galleryData, setGalleryData] = useState([]);
    const [productReviewData, setProductReviewData] = useState([]);

    const [videoUrl, setVideoUrl] = useState(null);
    const [popupVisible, setPopupVisible] = useState(false);
    const videoRef = useRef(null);
	
    const [selectedProduct, setSelectedProduct] = useState(null);

    // const [activeAccordion, setActiveAccordion] = useState({});
    const [sucessMessage, setSucessMessage] = useState(null);
    const [windowWidth, setWindowWidth] = useState(window.innerWidth);

    const containerRefs = useRef({});
    const [cityList, setCityList] = useState([]);
    const [errors, setErrors] = useState({});
    const [agreeChecked, setAgreeChecked] = useState(false); // State for checkbox

    const errorRef = useRef(null); // Create a ref for the input with an error
    const topNavRef = useRef(null);
    const id = 1;
    const [activesTab, setActivesTab] = useState(false);
    const [beforeAfterData,setBeforeAfterData] = useState([]);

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
        const handleResize = () => {
            setWindowWidth(window.innerWidth);
        };

        window.addEventListener('resize', handleResize);

        return () => {
            window.removeEventListener('resize', handleResize);
        };
    }, []);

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
    
  
      return () => clearInterval(intervalId);
    }, [isSubmit,timerActive]);
    useEffect(() => {
        fetchData();

    }, [slug])

    let pid = slug === "aligners" ? 2 : 1;
    const fetchData = async () => {
        try {
            setLoading(true);
    
            const [
                productListingResponse,
                productSectionResponse,
                productTreatmentResponse,
                productCategoryResponse,
                galleryResponse,
                productReviewResponse,
                beforeAfterDataResponse
            ] = await Promise.all([
                axios.get(`${process.env.REACT_APP_API_URL}productsListingByCatgeory/${slug}`),
                axios.get(`${process.env.REACT_APP_API_URL}productSectionByCatgeory/${slug}`),
                axios.get(`${process.env.REACT_APP_API_URL}productTreatmentsByCatgeory/${slug}`),
                axios.get(`${process.env.REACT_APP_API_URL}categoryDataBySlug/${slug}`),
                axios.get(`${process.env.REACT_APP_API_URL}gallery`),
                axios.get(`${process.env.REACT_APP_API_URL}productReviewByCatgeory/${pid}`),
                axios.get(`${process.env.REACT_APP_API_URL}GetBeforeAfterGalleryData/2`)
            ]);
    
            const thirdGallery = galleryResponse.data.data.filter(item => item.gallery_category_id === 32);
    
            setThirdGallery(thirdGallery);
            setProductsData(productListingResponse.data.data);
            setProductSectionData(productSectionResponse.data.data);
            setProductTreatmentData(productTreatmentResponse.data.data);
            setProductCategoryData(productCategoryResponse.data.data[0]);
            setGalleryData(galleryResponse.data.data);
            setProductReviewData(productReviewResponse.data.data);
            setBeforeAfterData(beforeAfterDataResponse.data.data);
          
        } catch (error) {
            console.error('Error fetching data:', error);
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

    const handleTabClick = (tabId) => {
        setActiveTab(tabId);
        setActivesTab(false);
        // Scroll to the corresponding section if needed
        const section = document.getElementById(`sec${tabId}`);
        if (section) {
            section.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    };
    // Section tab end here



    const openBookingPopup = (data) => {
        setSelectedProduct(data);
        getcityList();
        setErrors({});
        setDetailsPopupVisible(false);
        setBookingPopupVisible(true);
        document.body.classList.add('modal-open');

    };

    const closeBookingPopup = () => {
        setBookingPopupVisible(false);
        document.body.classList.remove('modal-open');
        clearForm();
    };
    const clearForm = () => {
      setFormData({
        name: "",
        phoneNumber: "",
        otp: "",
        isConsent: false,
      });
      setIsSubmit(false)
    };
    const openDetailsPopup = (data) => {
        setSelectedProduct(data);
        setDetailsPopupVisible(true);
        document.body.classList.add('modal-open');

    };

    const closeDetailsPopup = () => {
        setDetailsPopupVisible(false);
        document.body.classList.remove('modal-open');
    };
	
	// Function to handle opening the video popup
    const openPopupVideo = (url) => {
        setVideoUrl(url);
        setPopupVisible(true);
    };
	 useEffect(() => {
        const handleCanPlayThrough = () => {
           
            if (videoRef.current && popupVisible) {
               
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

    const handleBodyClick = (event) => {
        if (!event.target.closest('.popup_video')) {
            if (videoRef.current) {
                videoRef.current.pause();
            }
        }
    };

    function formatPrice(price) {
        // Convert to number if it's a string
        const numericPrice = typeof price === 'string' ? parseFloat(price) : price;
        // Format using toLocaleString
        const formattedPrice = numericPrice.toLocaleString('en-IN', { style: 'currency', currency: 'INR' });
        // Remove decimal part
        const integerPart = formattedPrice.split('.')[0];
        return integerPart;
    }

    // Scan booking from data start


    const [formData, setFormData] = useState({
        name: '',
        phoneNumber: '',
        city: '',
        otp: "",
        isConsent: false,
    });
    // const handleInputChange = (event) => {
    //     const { name, value } = event.target;
    //     setFormData({ ...formData, [name]: value });
    // };

    const handleInputChange = (event) => {
      let  { name, value, checked } = event.target;

      if (name === "phoneNumber") {
        value = value.replace(/[^0-9]/g,"")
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
        }
         else {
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
        if (!formData.name.trim()) {
            newErrors.name = 'Name is required';
        }
        if (!formData.phoneNumber.trim()) {
            newErrors.phoneNumber = 'Phone number is required';
        } else if (!/^\d{10}$/.test(formData.phoneNumber)) {
            newErrors.phoneNumber = 'Phone number must be 10 digits';
        }else if (!/^[6-9][0-9]{9}$/.test(formData.phoneNumber)) {
          newErrors.phoneNumber = 'Invalid phone number'; 
      }

        if (!formData.city || !formData.city.trim()) {
            newErrors.city = 'City is required';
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
                    errorRef.current.scrollIntoView({ behavior: 'smooth', block: 'center' });
                }
                return;
            }   else {
              setLoadings(true)
              setErrors(newErrors)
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
              setLoadings(false)
              setIsSubmit(true);
              setTimer(120);
              setSucessMessage(null);
            }, 1000);
          } else {
            setSucessMessage("OTP  sent request failed");
            setIsSubmit(true);
            setLoadings(false)
            setTimeout(() => {
              setSucessMessage(null);
            }, 500);
            console.error("Failed to submit form: ", otpResponse.status);
          }
        } catch (error) {
          setSucessMessage("OTP  sent request failed");
          setIsSubmit(true);
          setLoadings(false)
    
          setTimeout(() => {
            setSucessMessage(null);
          }, 500);
          console.error("Error submitting form: ", error);
        }

      
    };

  
    const handleCheckboxChange = (event) => {
        setAgreeChecked(event.target.checked);
    };


    const handleVerifyOtp = async(event) => {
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
        setLoadings(true)
  
      }
      const enteredOtpNumber = parseInt(enteredOtp);
      const otpNumber = parseInt(otp);
  
      if (enteredOtpNumber === otpNumber) {
        setOtpMessage("OTP Verified");
        setVerified(true);
  
        try{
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
            form_type:"scan",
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
          closeBookingPopup();
        }, 1000);
        setLoadings(false);
    }
  }
      else {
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
          setOtpMessage("OTP resend successfully")
          setTimer(120);
          setTimerActive(true);
          setLoadings(false);
          setTimeout(()=>{
            setOtpMessage(null)
          },3000)
        } else {
          setOtpMessage("OTP resend request failed")
          console.error("Failed to resend OTP: ", resendResult.status);
          setLoadings(false);
          setTimeout(()=>{
            setOtpMessage(null)
          },1500)
        }
      } catch (error) {
        setOtpMessage("OTP resend request failed")
        console.error("Error resending OTP: ", error);
        setLoadings(false);
        setTimeout(()=>{
          setOtpMessage(null)
        },1500)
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

    // Scan booking from data end


    const BannerSlide = () => {
        // const { image_url, mobile_img_url } = data;
        const image_url = "/images/aligner_banner.jpg";
        const mobile_img_url = "/images/mb_aligner_banner.jpg";
        const title = "Aligner banner";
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

        return (
            <div className="pc"><img loading="lazy" src={updatedSrc} alt={title} /></div>
        );
    }

    let whyAligners_sec = slug === "aligners" ? 34 : 42;
    let howAligners_sec = slug === "aligners" ? 35 : 43;
    // const [activeClick,setActiveClick] = useState(false);
    const handleMenuToggle = () => {
        setActivesTab(prevActiveTab => !prevActiveTab);
        // setActiveClick(true);
    };

    return (
      <>
        <MetaTags
          title={productCategoryData.meta_tag_title}
          description={productCategoryData.meta_tag_description}
          keywords={productCategoryData.meta_tag_keyword}
        />
        <Header />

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
            <div className="pgProduct">
              <section className="topbanner">
                <BannerSlide />
                {/* <div className="pc"><img src="/images/aligner_banner.jpg" alt="banner" /></div> */}
                <div className="container">
                  <div className="tx">
                    {productCategoryData?.productpage_heading}
                  </div>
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

                <div className={`container ${activesTab ? "active" : ""}`}>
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
                  <div className="dv">{productCategoryData?.name}</div>
                </div>
              </section>
              <section className="section sec1 hp_sec3">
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
                              <img src={treatment.image} />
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
                                // <span className="lk"></span>
                                <></>
                              )}
                            </div>
                          </div>
                        </SwiperSlide>
                      );
                    })}

                    {/* <SwiperSlide>

                                            <div className="item">
                                                <div className="pc"><img src="/images/pro_pic2.jpg" /></div>
                                                <div className="grad"></div>
                                                <div className="tx">
                                                    <div className="t1">Missing Tooth</div>
                                                    <div className="t2">When a tooth is missing</div>
                                                    <Link className="lk">Read more</Link>
                                                </div>
                                            </div>
                                        </SwiperSlide> */}

                    {/* <SwiperSlide>

                                            <div className="item">
                                                <div className="pc"><img src="/images/pro_pic9.jpg" /></div>
                                                <div className="grad"></div>
                                                <div className="tx">
                                                    <div className="t1">Deep Bite</div>
                                                    <div className="t2">Top teeth<br />hide the bottom ones</div>
                                                    <Link className="lk">Read more</Link>
                                                </div>
                                            </div>
                                        </SwiperSlide>


                                        <SwiperSlide>

                                            <div className="item">
                                                <div className="pc"><img src="/images/pro_pic10.jpg" /></div>
                                                <div className="grad"></div>
                                                <div className="tx">
                                                    <div className="t1">Crowding</div>
                                                    <div className="t2">Teeth sit on<br />top of each other</div>
                                                    <Link className="lk">Read more</Link>
                                                </div>
                                            </div>
                                        </SwiperSlide> */}

                    {/* <SwiperSlide>

                                            <div className="item">
                                                <div className="pc"><img src="/images/pro_pic11.jpg" /></div>
                                                <div className="grad"></div>
                                                <div className="tx">
                                                    <div className="t1">Open Bite</div>
                                                    <div className="t2">Top and bottom teeth<br />have a window in between</div>
                                                    <Link className="lk">Read more</Link>
                                                </div>
                                            </div>
                                        </SwiperSlide>


                                        <SwiperSlide>

                                            <div className="item">
                                                <div className="pc"><img src="/images/pro_pic12.jpg" /></div>
                                                <div className="grad"></div>
                                                <div className="tx">
                                                    <div className="t1">Proclination</div>
                                                    <div className="t2">Teeth stand<br />out of face</div>
                                                    <Link className="lk">Read more</Link>
                                                </div>
                                            </div>
                                        </SwiperSlide> */}

                    {/* <SwiperSlide>

                                            <div className="item">
                                                <div className="pc"><img src="/images/pro_pic12.jpg" /></div>
                                                <div className="grad"></div>
                                                <div className="tx">
                                                    <div className="t1">Crossbite</div>
                                                    <div className="t2">Teeth don't line up<br />when mouth closed</div>
                                                    <Link className="lk">Read more</Link>
                                                </div>
                                            </div>
                                        </SwiperSlide> */}
                  </Swiper>

                  {/* </div> */}
                </div>
              </section>

              <div id="ALIGN">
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
              </div>

              <section id="sec3" className="section sec2">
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
                              <Link
                                className="btn_1"
                                onClick={() => openBookingPopup(product)}
                              >
                                Book a Scan
                              </Link>
                              <Link
                                className="btn_1"
                                onClick={() => openDetailsPopup(product)}
                              >
                                Learn More
                              </Link>
                            </div>
                          </div>
                        </SwiperSlide>
                      );
                    })}
                  </Swiper>
                </div>
              </section>

              <section id="sec4" className="section sec3">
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
                                    alt={gallery.title}
                                  />
                                </div>
                                <div className="t2">{gallery.description}</div>
                              </div>
                            </div>
                          </div>
                        </SwiperSlide>
                      ))}

                    {/* {slug === "Aligners" ? (
                                            <>
                                                {galleryData.filter(item => item.gallery_category_id === 34).map((gallery, index) => (
                                                    <SwiperSlide key={index}>
                                                        <div className="item">
                                                            <div className="bx">
                                                                <div className="t1">{gallery.title}</div>
                                                                <div className="clearfix"></div>
                                                                <div className="ct">
                                                                    <div className="pc"><img src={gallery.image_url} alt={gallery.title} /></div>
                                                                    <div className="t2">{gallery.description}</div>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </SwiperSlide>
                                                ))}
                                            </>
                                        ) : (
                                            <>
                                                {galleryData.filter(item => item.gallery_category_id === 42).map((gallery, index) => (
                                                    <SwiperSlide key={index}>
                                                        <div className="item">
                                                            <div className="bx">
                                                                <div className="t1">{gallery.title}</div>
                                                                <div className="clearfix"></div>
                                                                <div className="ct">
                                                                    <div className="pc"><img src={gallery.image_url} alt={gallery.title} /></div>
                                                                    <div className="t2">{gallery.description}</div>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </SwiperSlide>
                                                ))}
                                            </>
                                        )} */}
                  </Swiper>
                  {/* </div> */}
                </div>
              </section>

              <section id="sec5" className="section sec4">
                <div className="container clearfix">
                  <div className="lt title">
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
                      <img src="/images/pro_curve.png" />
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
                      {/* {slug === "Aligners" ? (
                                                <>
                                                    {galleryData.filter(item => item.gallery_category_id === 35).map((gallery, index) => (
                                                        <SwiperSlide key={index}>
                                                            <div className="item">
                                                                <div className="dv">
                                                                    <div className="pc"><img src={gallery.image_url} alt={gallery.title} /></div>
                                                                    <div className="tx">
                                                                        <div className="t1">{gallery.title}</div>
                                                                        <div className="t2">{gallery.description}</div>
                                                                    </div>
                                                                </div>
                                                            </div>
                                                        </SwiperSlide>
                                                    ))}
                                                </>
                                            ) : (
                                                <>
                                                    {galleryData.filter(item => item.gallery_category_id === 43).map((gallery, index) => (
                                                        <SwiperSlide key={index}>
                                                            <div className="item">
                                                                <div className="dv">
                                                                    <div className="pc"><img src={gallery.image_url} alt={gallery.title} /></div>
                                                                    <div className="tx">
                                                                        <div className="t1">{gallery.title}</div>
                                                                        <div className="t2">{gallery.description}</div>
                                                                    </div>
                                                                </div>
                                                            </div>
                                                        </SwiperSlide>
                                                    ))}
                                                </>
                                            )} */}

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
                    {/* </div> */}

                    <h2
                      class="highlight-text"
                      dangerouslySetInnerHTML={{
                        __html: productCategoryData?.sec5_how_subfooter,
                      }}
                    />
                  </div>
                </div>
              </section>

              {productCategoryData.id === 2 ? (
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
                                  src={data.mobile_img_url}
                                  alt={data.title}
                                />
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
                      </Swiper>
                    </div>
                  </div>
                </section>
              ) : (
                <></>
              )}

              <section id="sec7" className="section sec6">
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
                                <img src={review.user_image} />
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

                    {/* <SwiperSlide>

                                            <div className="item">
                                                <div className="nm_ct">
                                                    <div className="pc"><img src="/images/rev_pic2.jpg" /></div>
                                                    <div className="nm">John D</div>
                                                </div>
                                                <div className="st">
                                                    <div className="bg"></div>
                                                    <div className="pc"><img src="/images/stars.png" /></div>
                                                </div>
                                                <div className="clear"></div>
                                                <div className="tx">As someone who was hesitant about traditional braces, Whistle's innovative
                                                    approach with invisible aligners was a game-changer for me. The use of AI and 3D printing
                                                    made the entire process seamless. The team of Orthodontists from Clove Dental was phenomenal
                                                    in tailoring a plan just for me. I now have a perfectly aligned smile that I'm proud to show
                                                    off!</div>
                                            </div>
                                        </SwiperSlide> */}
                    {/* <SwiperSlide>

                                            <div className="item">
                                                <div className="nm_ct">
                                                    <div className="pc"><img src="/images/rev_pic3.jpg" /></div>
                                                    <div className="nm">Emily R</div>
                                                </div>
                                                <div className="st">
                                                    <div className="bg"></div>
                                                    <div className="pc"><img src="/images/stars.png" /></div>
                                                </div>
                                                <div className="clear"></div>
                                                <div className="tx">Whistle's range of smile-enhancing solutions is truly revolutionary. From crowns
                                                    to teeth whitening, they have it all. The personalized approach, with the help of AI and
                                                    cutting-edge materials, made my smile transformation journey smooth and comfortable. Clove
                                                    Dental's Orthodontists were supportive and knowledgeable throughout.</div>
                                            </div>
                                        </SwiperSlide> */}
                  </Swiper>
                  {/* </div> */}
                  {/* <Link className="btn_1">View All</Link> */}
                </div>
              </section>

              {productCategoryData.id === 2 ? (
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
                            __html:
                              productCategoryData?.sec8_beforeafter_subhead,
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
                                <img src={slide.before_img} alt="img" />
                                <div className="lbl">Before</div>
                              </div>
                              <div className="pc pc2">
                                <img src={slide.after_img} alt="img" />
                                <div className="lbl">After</div>
                              </div>
                              <div className="t1">{slide.title} </div>
                              <div className="t2">{slide.description}</div>
                            </div>
                          </SwiperSlide>
                        ))}

                        {/* <SwiperSlide>
                      <div className="item">
                        <div className="pc pc1">
                          <img src="/images/pro_pic1.jpg" />
                          <div className="lbl">Before</div>
                        </div>
                        <div className="pc pc2">
                          <img src="/images/pro_pic1.jpg" />
                          <div className="lbl">After</div>
                        </div>
                        <div className="t1">Pellentesque sagittis purus</div>
                        <div className="t2">
                          Nulla at mauris in magna aliquet fermentum eget rutrum
                          nunc.
                        </div>
                      </div>
                    </SwiperSlide>
                    <SwiperSlide>
                      <div className="item">
                        <div className="pc pc1">
                          <img src="/images/pro_pic1.jpg" />
                          <div className="lbl">Before</div>
                        </div>
                        <div className="pc pc2">
                          <img src="/images/pro_pic1.jpg" />
                          <div className="lbl">After</div>
                        </div>
                        <div className="t1">Cras non quam mattis</div>
                        <div className="t2">
                          Phasellus fermentum ligula non ex imperdiet bibendum.
                        </div>
                      </div>
                    </SwiperSlide> */}
                      </Swiper>
                      {/* </div> */}
                    </div>
                  </section>
                </React.Fragment>
              ) : (
                <></>
              )}

              <section id="sec9" className="section sec8">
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
              </section>

              {/* <Faq faqCategoryId={2} /> */}

              <Faq faqCategoryId={pid} sectionId="sec10" />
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
                          maxLength={50}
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
                              Whistle and its partners and override DND
                              settings.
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
                              Whistle and its partners and override DND
                              settings.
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
                    />
                  </div>
                  <div className="lt">
                    <div className="pc">
                      <img src={selectedProduct.image_url} />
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

export default Product;