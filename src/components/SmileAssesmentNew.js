import React,{useState,useEffect,useRef} from "react";
import axios from "axios";

import HeaderLanding  from "./layouts/HeaderLanding.js";
// import FooterLanding from "./layouts/FooterLanding";
import { Link, useLocation,useNavigate } from 'react-router-dom';
import { OverlayLoader } from "./OverlayLoader.js";
import Loading from "./Loading.js";
import PageNotFound from "./PageNotFound.js";

//import WithMindExpressionScript1 from "./WithMindExpressionScript1.js";

const SmileAssesmentNew = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    phoneNumber: '',
    city: '',
    otp : '',
    isConsent2: false, 

});
const [loading, setLoading] = useState(false);
const[loadings,setLoadings] =useState(false); 
const [isSubmit, setIsSubmit] = useState(false)

const [sucessMessage, setSucessMessage] = useState(null);
const [errors, setErrors] = useState({});
const errorRef = useRef(null);
const [timer, setTimer] = useState(120);
const [timerActive, setTimerActive] = useState(true);
const [enteredOtp, setEnteredOtp] = useState('');
const [verificationResult, setVerificationResult] = useState('');
const [otp, setOtp] = useState('');
const [ verified, setVerified] =useState(false)
const [cityList, setCityList] = useState([]);
const [formId, setFormId] = useState('');
const [showOtpVerifiedLoader, setShowOtpVerifiedLoader] = useState(false)
const [otpMessage, setOtpMessage] = useState(null)
const [firstGallery, setFirstGallery] = useState([]);
const [windowWidth, setWindowWidth] = useState(window.innerWidth);
const [isExist , setIsExist] = useState(false);
const [tableName , setTableName] = useState(null);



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
        setTableName(response.data?.table_name);
         return response.data?.table_name;
      } catch (error) {
        console.error("Error fetching cities:", error);
      }
    };

    useEffect(() => {
      generateFormId();
      isCampaignExist();
  }, []);
   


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
      } else if (name === "city") {
        if(!value.length){
          setErrors((prevErrors) => ({
            ...prevErrors,
            [name]: "City is required", 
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
        newErrors.phoneNumber = 'Phone number must be 10 digits ';
    }else if (!/^[6-9][0-9]{9}$/.test(formData.phoneNumber)) {
      newErrors.phoneNumber = 'Invalid phone number'; 
  } 

    if( !formData.city) {
      newErrors.city = 'City is required';
    }
    // if( !formData.otp.trim()) {
    //   newErrors.otp = 'Otp is required';
    // }

  //   if (!enteredOtp.trim()) { // Check for enteredOtp instead of formData.otp
  //     newErrors.otp = 'OTP is required';
  // }
    if (!formData.isConsent2) {
        newErrors.isConsent2 = 'You must agree to the terms';
    }
  

    return newErrors;
};


const urlParams = new URLSearchParams(window.location.search);
const utmSource = urlParams.get('utm_source');
const utmMedium = urlParams.get('utm_medium');
const utmCampaign = urlParams.get('utm_campaign');
const gadSource = urlParams.get('gad_source');
const gclid = urlParams.get('gclid');
const utmTerm = urlParams.get('utm_term');


      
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
    } else {
      setShowOtpVerifiedLoader(true);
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
      setSucessMessage('OTP request sent successfully');
      const receivedOtp = otpResponse?.data?.data?.otp;
   
      setOtp(receivedOtp); 
      

      setTimeout(() => {
        setShowOtpVerifiedLoader(false);
        setIsSubmit(true);
        setTimer(120);
        setTimerActive(true);
        setSucessMessage(null);
      }, 1000);
    } else {
      setSucessMessage('OTP  sent request failed');
      setShowOtpVerifiedLoader(false);
      setIsSubmit(true);
      setTimeout(() => { 
        setSucessMessage(null);
    }, 500);
      console.error('Failed to submit form: ', otpResponse.status);
    }
    
  } catch (error) {
    setSucessMessage('OTP  sent request failed');
    setIsSubmit(true);
    setShowOtpVerifiedLoader(false);
    
    setTimeout(() => { 
      setSucessMessage(null);
  }, 500);
    console.error('Error submitting form: ', error);
  }
};




const handleVerifyOtp = (event) => {
  event.preventDefault();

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

  if (!enteredOtp.trim()) {
    setErrors((prevErrors) => ({
      ...prevErrors,
      otp: 'OTP is required',
    }));
    return;
  } else {
    setShowOtpVerifiedLoader(true);
  }
  const enteredOtpNumber = parseInt(enteredOtp);
  const otpNumber = parseInt(otp);

  if (enteredOtpNumber === otpNumber) {
    setOtpMessage("OTP Verified")
    // setSucessMessage("OTP Verified")

    setVerificationResult('OTP Verified');
    setTimer(0);

    setTimeout(() => {
      setVerified(true);
      setTimerActive(false);
      setShowOtpVerifiedLoader(false);
      // setSucessMessage(null)
      setOtpMessage(null)
      navigate('/smile-test', {
        state: {
          utmSource,
          utmMedium,
          utmCampaign,
          gadSource,
          gclid,
          utmTerm,
          name: formData.name,
          phoneNumber: formData.phoneNumber,
          otp,
          city: formData.city,
          formId,
          form_type: 'Campaign Assessment',
          corporate: null,
          endpoint: tableName,
        },
      });
    }, 3000);
  } else {
    setOtpMessage("OTP Verification Failed")
    setTimeout(() => {
      setVerificationResult('OTP Verification Failed');
      setShowOtpVerifiedLoader(false);
      setOtpMessage(null)
    }, 3000);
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
    console.error('Error resending OTP: ', error);
    setOtpMessage("OTP resend request failed")
    setShowOtpVerifiedLoader(false);
    setTimeout(()=>{
      setOtpMessage(null)
    },1500)
  }
};

useEffect(()=>{
  getcityList();
  fetchData();
},[])

const getcityList = async () => {
  try {
    if (utmCampaign) {
      const cityData = await axios.get(
        `${process.env.REACT_APP_API_URL}smile-assessment-city`,
        {
          params: {
            landing_campaign: utmCampaign,
          },
        }
      );
      // const cityData = await axios.get(`http://localhost/whistlesite/backend/api/smile-assessment-city`, {
      //   params: {
      //     landing_campaign: utmCampaign
      //   }
      // });
      if(cityData.data.data[0]==null){
        const result = await axios.get(
          `${process.env.REACT_APP_API_URL}location`
        );
        const data = result.data.data;
        setCityList(data);
      }
      else{
        const parsedData = JSON.parse(cityData.data.data[0].city);
      if(parsedData==null){
        const result = await axios.get(
          `${process.env.REACT_APP_API_URL}location`
        );
        const data = result.data.data;
        setCityList(data);
      }
      else{
        const arr = [];
        parsedData.forEach((element) => {
          arr.push({ city: element });
        });
        setCityList(arr);
      }
      }
      
      
     
    } else {
      const result = await axios.get(
        `${process.env.REACT_APP_API_URL}location`
      );
      const data = result.data.data;
      setCityList(data);
    }
  } catch (error) {
    console.error("Error occured while fetching cities", error);
  }
};
  

const fetchData = async () => {
  try {
      setLoading(true);
      const [galleryResponse] = await Promise.all([axios.get(`${process.env.REACT_APP_API_URL}gallery`)]);
      const firstGallery = galleryResponse.data.data.filter((item) => item.id === 166);
      console.log("BannerSlides data:", firstGallery);
      setFirstGallery(firstGallery);
  } catch (error) {
      console.error('Error fetching data:', error);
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
        {loading?<Loading/>: isExist === false && loading === false? (<PageNotFound />):(
          <div className="pgProduct landing smile">
          <section className="section sec1 new-sec1">
          <div className="left_content">
          
    {firstGallery.length > 0 ? (
      firstGallery.map((data, index) => (
        <img 
          key={index} 
          src={data.image_url} 
          alt={data.img_alt_text || "Image"} 
          title={data.img_title || "Image Title"} 
          className="banner-img desk" 
        />
      ))
    ) : (
      <p>No image found.</p>
    )}

{firstGallery.length > 0 ? (
      firstGallery.map((data, index) => (
        <img 
          key={index} 
          src={data.mobile_img_url} 
          alt={data.img_alt_text || "Image"} 
          title={data.img_title || "Image Title"} 
          className="banner-img mob" 
        />
      ))
    ) : (
      <p>No image found.</p>
    )}
                 {/* {firstGallery.map((data, index) => (
                  <BannerSlides key={index} data={data} />
                ))} */}
              </div>
          <div className={`container right_content position-relative ${showOtpVerifiedLoader ? "overflow-hidden": ""}`} >
            {showOtpVerifiedLoader && <OverlayLoader/>}

              <form id="sec99" onSubmit={handleBookingForm}>
                {sucessMessage && (
                  <div className="alert alert-success" role="alert">
                    {sucessMessage}
                  </div>
                )}
                <div class="title center titles">
                  <h1 className="assesmemt-title">
                    Take the <span>30-Second Smile Assessment</span> Now!
                  </h1>
                  {/* <div className="sm_tx1">
                    Answer a few questions and avail a <br />
                    <span>free Orthodontist Consult</span> worth{" "}
                    <b>&#8377; 1500!</b>
                  </div> */}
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
                  <div className="bxs">
                  <div className="name-img1">
                    <img src="/images/frm_city.svg" alt="city-img" />
                  </div>
                  <select
                    className="selects"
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
                    I hereby consent to receive calls / messages from Whistle
                    and its partners and override DND settings.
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
        </div>
        )}
        
        {/* <FooterLanding /> */}
      </>
    );
}
export default SmileAssesmentNew;

//export default WithMindExpressionScript1(SmileAssesmentNew)