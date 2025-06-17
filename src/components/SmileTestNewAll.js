import React, { useState, useEffect, useRef } from "react";

import HeaderLanding from "./layouts/HeaderLanding.js";
// import FooterLanding from "./layouts/FooterLanding";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { useLocation } from "react-router-dom";
import Loading from "./Loading.js";
import { OverlayLoader } from "./OverlayLoader.js";

//import WithMindExpressionScript1 from "./WithMindExpressionScript1.js";

// Parent component
const SmileTest = () => {
  const [selectedItems, setSelectedItems] = useState([]);
  const [allSelectedItems, setAllSelectedItems] = useState([]);
  // const [fileUploaded, setFileUploaded] = useState(false);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const [otpFormData, setOtpFormData] = useState({
    name: "",
    phoneNumber: "",
    city: "",
    otp: "",
    isConsent2: true,
  });
  const [showOtpVerifiedLoader, setShowOtpVerifiedLoader] = useState(false);
  const [isSubmit, setIsSubmit] = useState(false);
  const [sucessMessage, setSucessMessage] = useState(null);
  const [sucessMessagequestion, setsucessMessagequestion] = useState(null);

  const [errors, setErrors] = useState({});
  const errorRef = useRef(null);
  const [otp, setOtp] = useState("");
  const [verified, setVerified] = useState(false);
  const [cityList, setCityList] = useState([]);
  //const [formId, setFormId] = useState('');
  const [otpMessage, setOtpMessage] = useState(null);
  const [timer, setTimer] = useState(120);
  const [timerActive, setTimerActive] = useState(true);
  const [enteredOtp, setEnteredOtp] = useState("");
  const [completionPercentage, setCompletionPercentage] = useState(0);
  const [verificationResult, setVerificationResult] = useState("");
  const [currentStep, setCurrentStep] = useState(1); // Start with step 1
  const [isExist , setIsExist] = useState(null);
  const [tableName , setTableName] = useState(null);

  // useEffect(() => {
  //   const button = document.querySelector(".shake-button");

  //   if (button) {
  //     const interval = setInterval(() => {
  //       button.classList.add("shake-animation");

  //       setTimeout(() => {
  //         button.classList.remove("shake-animation");
  //       }, 500);
  //     }, 5000); // Run every 5 seconds

  //     // Clean up interval on component unmount
  //     return () => clearInterval(interval);
  //   } else {
  //     console.error("Button with class 'shake-button' not found.");
  //   }
  // }, []);

  const location = useLocation();
  const {
    utmSource,
    utmMedium,
    utmCampaign,
    gadSource,
    gclid,
    utmTerm,
    formId,
    form_type,
    corporate,
  } = location.state;

  const minutes = Math.floor(timer / 60);
  const seconds = timer % 60;
  

//   const getcityList = async () => {
//     try {
//       if (utmCampaign) {
//         const cityData = await axios.get(
//           `${process.env.REACT_APP_API_URL}smile-assessment-city`,
//           {
//             params: {
//               landing_campaign: utmCampaign,
//             },
//           }
//         );
//         // const cityData = await axios.get(`http://localhost/whistlesite/backend/api/smile-assessment-city`, {
//         //   params: {
//         //     landing_campaign: utmCampaign
//         //   }
//         // });
//         const parsedData = JSON.parse(cityData.data.data[0].city);
//         const arr = [];
//         parsedData.forEach((element) => {
//           arr.push({ city: element });
//         });
//         setCityList(arr);
//       } else {
//         const result = await axios.get(
//           `${process.env.REACT_APP_API_URL}location`
//         );
//         const data = result.data.data;
//         setCityList(data);
//       }
//     } catch (error) {
//       console.error("Error occured while fetching cities", error);
//     }
//   };
const isCampaignExist = async () => {
    try {
      setLoading(true);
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
      setIsExist(false);
    }
    finally {
      setLoading(false); // Reset loading in finally block
    }
  };

const getcityList = async (tableName) => {
  try {
    if (utmCampaign) {
      const cityData = await axios.get(
        `${process.env.REACT_APP_API_URL}smile-assessment-city`,
        {
          params: {
            landing_campaign: utmCampaign,
            table_name: tableName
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
  
    
const handleResendClick = async (event) => {
    event.preventDefault();
    setShowOtpVerifiedLoader(true);
    try {
      const resendResult = await axios({
        method: "post",
        url: `${process.env.REACT_APP_API_URL}sendOtpRequest`,
        headers: {
          "Content-Type": "application/json",
        },
        data: {
          name: otpFormData.name,
          mobile: otpFormData.phoneNumber,
        },
      });

      if (resendResult.status === 201) {
        setOtp(resendResult.data?.data?.otp);
        setOtpMessage("OTP resend successfully");
        setTimer(120);
        setShowOtpVerifiedLoader(false);
        setTimerActive(true);
        setTimeout(() => {
          setOtpMessage(null);
        }, 3000);
      } else {
        setOtpMessage("OTP resend request failed");
        console.error("Failed to resend OTP: ", resendResult.status);
        setShowOtpVerifiedLoader(false);
        setTimeout(() => {
          setOtpMessage(null);
        }, 1500);
      }
    } catch (error) {
      console.error("Error resending OTP: ", error);
      setOtpMessage("OTP resend request failed");
      setShowOtpVerifiedLoader(false);
      setTimeout(() => {
        setOtpMessage(null);
      }, 1500);
    }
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

  const handleBookingForm = async (event) => {
    try {
      event.preventDefault();
      if (allSelectedItems.length < 5) {
        setsucessMessagequestion("Please Answer All Questions");
        return;
      }
     
      const newErrors = validateForm();
      console.log(otpFormData);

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
          name: otpFormData.name,
          mobile: otpFormData.phoneNumber,
        },
      });

      if (otpResponse.status === 201) {
        setSucessMessage("OTP request sent successfully");
        const receivedOtp = otpResponse?.data?.data?.otp;

        setOtp(receivedOtp);

        setTimeout(() => {
          setShowOtpVerifiedLoader(false);
          setIsSubmit(true);
          setTimer(120);
          setSucessMessage(null);
        }, 1000);
      } else {
        setSucessMessage("OTP  sent request failed");
        setShowOtpVerifiedLoader(false);
        setIsSubmit(true);
        setTimeout(() => {
          setSucessMessage(null);
        }, 500);
        console.error("Failed to submit form: ", otpResponse.status);
      }
    } catch (error) {
      setSucessMessage("OTP  sent request failed");
      setIsSubmit(true);
      setShowOtpVerifiedLoader(false);

      setTimeout(() => {
        setSucessMessage(null);
      }, 500);
      console.error("Error submitting form: ", error);
    }
  };

  const handleVerifyOtp = (event) => {
    event.preventDefault();
    const enteredOtp = otpFormData.otp;

    if (!otpFormData.name.trim()) {
      setErrors((prevErrors) => ({
        ...prevErrors,
        name: "Name is required",
      }));
      return;
    }

    if (!otpFormData.phoneNumber.trim()) {
      setErrors((prevErrors) => ({
        ...prevErrors,
        phoneNumber: "Phone number is required",
      }));
      return;
    }
    if (otpFormData.phoneNumber.length > 0) {
      if (!/^\d{10}$/.test(otpFormData.phoneNumber)) {
        setErrors((prevErrors) => ({
          ...prevErrors,
          phoneNumber: "Phone number must be 10 digits",
        }));
        return;
      } else if (!/^[6-9][0-9]{9}$/.test(otpFormData.phoneNumber)) {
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
        otp: "OTP is required",
      }));
      return;
    } else {
      setShowOtpVerifiedLoader(true);
    }
    const enteredOtpNumber = parseInt(enteredOtp);
    const otpNumber = parseInt(otp);

    if (enteredOtpNumber === otpNumber) {
      setOtpMessage("OTP Verified");
      // setSucessMessage("OTP Verified")
      setVerificationResult("OTP Verified");
      setTimer(0);
      handleFinishButtonClick();

      setTimeout(() => {
        setVerified(true);
        setTimerActive(false);
        setShowOtpVerifiedLoader(false);
        // setSucessMessage(null)
        setOtpMessage(null);
      }, 3000);
    } else {
      setOtpMessage("OTP Verification Failed");
      setTimeout(() => {
        setVerificationResult("OTP Verification Failed");
        setShowOtpVerifiedLoader(false);
        setOtpMessage(null);
      }, 3000);
    }
  };

  const handleInputChange = (event) => {
    let { name, value, checked } = event.target;

    if (name === "phoneNumber") {
      value = value.replace(/[^0-9]/g, "");
    }

    if (name === "name" && !/^[a-zA-Z\s]*$/.test(value)) {
      setErrors((prevErrors) => ({
        ...prevErrors,
        [name]: "Name is required",
      }));
      return;
    }

    setOtpFormData({
      ...otpFormData,
      [name]: name === "isConsent2" ? checked : value,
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
            [name]: "Phone number must be 10 digits",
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
      if (!value.length) {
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
    if (!otpFormData.name.trim()) {
      newErrors.name = "Name is required";
    }

    if (!otpFormData.phoneNumber.trim()) {
      newErrors.phoneNumber = "Phone number is required";
    } else if (!/^\d{10}$/.test(otpFormData.phoneNumber)) {
      newErrors.phoneNumber = "Phone number must be 10 digits ";
    } else if (!/^[6-9][0-9]{9}$/.test(otpFormData.phoneNumber)) {
      newErrors.phoneNumber = "Invalid phone number";
    }

    if (!otpFormData.city) {
      newErrors.city = "City is required";
    }
    // if( !formData.otp.trim()) {
    //   newErrors.otp = 'Otp is required';
    // }

    //   if (!enteredOtp.trim()) { // Check for enteredOtp instead of formData.otp
    //     newErrors.otp = 'OTP is required';
    // }
    if (!otpFormData.isConsent2) {
      newErrors.isConsent2 = "You must agree to the terms";
    }

    return newErrors;
  };

  useEffect(() => {
    const scrollToTop = () => {
      setTimeout(() => {
        window.scrollTo(0, 0);
      }, 100);
    };

    scrollToTop();
  }, []);

  useEffect(() => {
    const totalItems = 5;
    // const selectedItemsCount = selectedItems.length;
    const basePercentage = Math.round(((currentStep-1)  / totalItems) * 100);
    const newCompletionPercentage = basePercentage;
    
    setCompletionPercentage(Math.min(newCompletionPercentage, 100));
  }, [currentStep,selectedItems]);
  console.log("current Step",currentStep);

  const handleItemClick = (itemId, sectionId, itemText) => {
    const sectionItems = {
      sec1: ["mild", "moderate", "severe", "no-crowding"],
      sec2: ["milds", "moderates", "severes", "no-crowdings"],
      sec3: ["underbite", "overbite", "crossbite", "no-issues"],
      // sec4: [
      //   "braces",
      //   "root-canal",
      //   "aligners",
      //   "implants",
      //   "whitening",
      //   "none",
      // ],
      sec5: ["self-esteem", "misaligned", "improving", "straighten", "others"],
      sec6: ["20-25", "25-30", "30-35", "above-35"],
    };

    setSelectedItems((prevSelectedItems) => {
      const updatedSelectedItems = prevSelectedItems.filter(
        (item) => !sectionItems[sectionId]?.includes(item)
      );

      return [...updatedSelectedItems, itemId];
    });
    setAllSelectedItems((prevAllSelectedItems) => {
      const updatedItems = [
        ...prevAllSelectedItems.filter(
          (item) => Object.keys(item)[0] !== sectionId
        ),
        { [sectionId]: { id: itemId, text: itemText } },
      ];
      return updatedItems;
    });
    setCurrentStep((prev) => prev + 1);
  };

  // const handleFileChange = () => {
  //   setFileUploaded(true);
  // };
  const handleFinishButtonClick = async () => {
    setLoading(true);
  
    // Helper: Get selected value by section ID
    const getSectionValue = (sectionId) =>
      allSelectedItems.find((item) => item[sectionId])?.[sectionId]?.text;
  
    // Validate required fields
    const requiredSections = ["sec1", "sec2", "sec3", "sec5", "sec6"];
    const missing = requiredSections.filter((sec) => !getSectionValue(sec));
  
    if (missing.length > 0) {
      alert("Please complete all required steps before submitting.");
      setLoading(false);
      return;
    }
  
    const formData = new FormData();
    formData.append("survey_how_teeth_crowding", getSectionValue("sec1"));
    formData.append("survey_how_teeth_spacing", getSectionValue("sec2"));
    formData.append("survey_how_bite", getSectionValue("sec3"));
    formData.append("survey_reason", getSectionValue("sec5"));
    formData.append("survey_age", getSectionValue("sec6"));
  
    // Additional meta data
    formData.append("utm_campaign", utmCampaign);
    formData.append("utm_medium", utmMedium);
    formData.append("utm_source", utmSource);
    formData.append("gad_source", gadSource);
    formData.append("gclid", gclid);
    formData.append("utm_term", utmTerm);
    formData.append("verify_user", otp);
    formData.append("name", otpFormData.name);
    formData.append("mobile", otpFormData.phoneNumber);
    formData.append("city", otpFormData.city);
    formData.append("form_type", form_type);
    formData.append("corrpoate", corporate);
    formData.append("form_id", formId);
  
    try {
      for (let [key, value] of formData.entries()) {
        console.log(`${key}:`, value);
      }
       let endPoint = 'addCampaignBooking';
      if(tableName === "dynamic_campaign_table"){
       endPoint = 'addCampaignBookingDynamic';
      }
  
      const surveyReport = await axios.post(
        `${process.env.REACT_APP_API_URL}${endPoint}`,
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );
  
      setTimeout(() => {
        setLoading(false);
        navigate("/thank-you");
      }, 1000);
  
      if (surveyReport.status !== 201) {
        console.error("Survey report was not successfully submitted");
      }
    } catch (error) {
      console.error("Error uploading form data:", error);
      setTimeout(() => {
        setLoading(false);
        navigate("/thank-you");
      }, 1000);
    }
  };
  
 useEffect(() => {
    const initializeData = async () => {
      setLoading(true);
      const tbl = await isCampaignExist();
      await Promise.all([ getcityList(tbl)]);
      
    };
    initializeData();
  }, []);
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
      ) : (
        <>
          <div className="smiletest">
            <div id="topnavpos"></div>
            <section id="topNav" className="topnav2">
              <div className="mb_ttl" id="mb_ttl"></div>
              <div className="container">
                <div className="bar">
                  <div
                    className="bar_val"
                    style={{ width: `${completionPercentage}%` }}
                  ></div>
                </div>
                <div
                  className={`lbl ${
                    completionPercentage === 100 ? "active" : ""
                  }`}
                >{`${currentStep-1} / 5`}</div>
              </div>
            </section>
            <div className="compulsory-sec">
  <p>{6-currentStep} answers left to unlock your Free Orthodontist Consultation worth Rs. 1500.</p> </div>
            {currentStep > 1 && (
  <button className="back-button" onClick={() => setCurrentStep((prev) => prev - 1)}><svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
  <path d="M15 5L8 12L15 19" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
</svg></button>
)}
            {currentStep === 1 &&(<section id="sec1" className="section sec1">
              <div className="container">
                <div className="title center">
                  <h1>
                    How's your <span>teeth crowding?</span>
                  </h1>
                  <div className="tx">
                    Teeth crowding is when there is insufficient space in the
                    mouth, teeth overlap each other and become misaligned.
                  </div>
                </div>
                <div className="bx">
                  <div
                    className={`dv ${
                      selectedItems.includes("mild") ? "active" : ""
                    }`}
                    onClick={() => handleItemClick("mild", "sec1", "Mild")}
                  >
                    <div>
                      <div className="img_cnt">
                        {/* <img
                          className="pc"
                          src="images/mild-crowding.svg"
                          alt="mild-crowding-img"
                        /> */}
                        <img
                          className="pc"
                          src="images/mild-crowding-1.svg"
                          alt="mild-crowding-1-img"
                        />
                        <img
                          src="images/placeholder.png"
                          alt="placeholder-img"
                        />
                      </div>
                      <p>Mild</p>
                    </div>
                  </div>
                  <div
                    className={`dv ${
                      selectedItems.includes("moderate") ? "active" : ""
                    }`}
                    onClick={() =>
                      handleItemClick("moderate", "sec1", "Moderate")
                    }
                  >
                    <div>
                      <div className="img_cnt">
                        {/* <img
                          className="pc"
                          src="images/moderate-crowding.svg"
                          alt="moderate-crowding-img"
                        /> */}
                        <img
                          className="pc"
                          src="images/moderate-crowding-1.svg"
                          alt="moderate-crowding-1-img"
                        />
                        <img
                          src="images/placeholder.png"
                          alt="placeholder-img"
                        />
                      </div>
                      <p>Moderate</p>
                    </div>
                  </div>
                  <div
                    className={`dv ${
                      selectedItems.includes("severe") ? "active" : ""
                    }`}
                    onClick={() => handleItemClick("severe", "sec1", "Severe")}
                  >
                    <div>
                      <div className="img_cnt">
                        {/* <img
                          className="pc"
                          src="images/crooked-teeth.svg"
                          alt="crooked-teeth-img"
                        /> */}
                        <img
                          className="pc"
                          src="images/crooked-teeth-1.svg"
                          alt="crooked-teeth-1-img"
                        />
                        <img
                          src="images/placeholder.png"
                          alt="placeholder-img"
                        />
                      </div>
                      <p>Severe</p>
                    </div>
                  </div>
                  <div
                    className={`dv ${
                      selectedItems.includes("no-crowding") ? "active" : ""
                    }`}
                    onClick={() =>
                      handleItemClick(
                        "no-crowding",
                        "sec1",
                        "I have no teeth crowding"
                      )
                    }
                  >
                    <div>
                      <p>I have no teeth crowding</p>
                    </div>
                  </div>
                </div>
              </div>
            </section>)}

            {currentStep === 2 && (<section id="sec2" className="section sec1">
              <div className="container">
                <div className="title center">
                  <h2>
                    How's your <span>teeth spacing?</span>
                  </h2>
                  <div className="tx">
                    Teeth spacing is when there are visible spaces between your
                    teeth.
                  </div>
                </div>
                <div className="bx">
                  <div
                    className={`dv ${
                      selectedItems.includes("milds") ? "active" : ""
                    }`}
                    onClick={() => handleItemClick("milds", "sec2", "Mild")}
                  >
                    <div>
                      <div className="img_cnt">
                        {/* <img
                          className="pc"
                          src="images/gaps-mild.svg"
                          alt="gaps-mild-img"
                        /> */}
                        <img
                          className="pc"
                          src="images/gaps-mild-1.svg"
                          alt="gaps-mild-1-img"
                        />
                        <img
                          src="images/placeholder.png"
                          alt="placeholder-img"
                        />
                      </div>
                      <p>Mild</p>
                    </div>
                  </div>
                  <div
                    className={`dv ${
                      selectedItems.includes("moderates") ? "active" : ""
                    }`}
                    onClick={() =>
                      handleItemClick("moderates", "sec2", "Moderate")
                    }
                  >
                    <div>
                      <div className="img_cnt">
                        {/* <img
                          className="pc"
                          src="images/gaps-moderate.svg"
                          alt="gaps-moderate-img"
                        /> */}
                        <img
                          className="pc"
                          src="images/gaps-moderate-1.svg"
                          alt="gaps-moderate-1-img"
                        />
                        <img
                          src="images/placeholder.png"
                          alt="placeholder-img"
                        />
                      </div>
                      <p>Moderate</p>
                    </div>
                  </div>
                  <div
                    className={`dv ${
                      selectedItems.includes("severes") ? "active" : ""
                    }`}
                    onClick={() => handleItemClick("severes", "sec2", "Severe")}
                  >
                    <div>
                      <div className="img_cnt">
                        {/* <img
                          className="pc"
                          src="images/gaps-severe.svg"
                          alt="gaps-severe-img"
                        /> */}
                        <img
                          className="pc"
                          src="images/gaps-severe-1.svg"
                          alt="gaps-severe-1-img"
                        />
                        <img
                          src="images/placeholder.png"
                          alt="placeholder-img"
                        />
                      </div>
                      <p>Severe</p>
                    </div>
                  </div>
                  <div
                    className={`dv ${
                      selectedItems.includes("no-crowdings") ? "active" : ""
                    }`}
                    onClick={() =>
                      handleItemClick(
                        "no-crowdings",
                        "sec2",
                        "I have no teeth gaps"
                      )
                    }
                  >
                    <div>
                      <p>I have no teeth gaps</p>
                    </div>
                  </div>
                </div>
              </div>
            </section>)}

            {currentStep === 3 && (<section id="sec3" className="section sec1">
              <div className="container">
                <div className="title center">
                  <h2>
                    How's your <span>bite?</span>
                  </h2>
                  <div className="tx opt1">
                    <div className="dv">
                      <b>Under Bite</b> - When the lower front teeth protrude
                      beyond the upper front teeth when the jaw is closed.
                    </div>
                    <div className="dv">
                      <b>Over Bite</b> - When the upper front teeth overlap over
                      the lower front teeth when the jaw is closed.
                    </div>
                    <div className="dv">
                      <b>Crossbite</b> - When one or more of your teeth don't
                      line up properly with your mouth closed.
                    </div>
                  </div>
                </div>
                <div className="bx">
                  <div
                    className={`dv ${
                      selectedItems.includes("underbite") ? "active" : ""
                    }`}
                    onClick={() =>
                      handleItemClick("underbite", "sec3", "Underbite")
                    }
                  >
                    <div>
                      <div className="img_cnt">
                        {/* <img
                          className="pc"
                          src="images/underbite.svg"
                          alt="underbite-img"
                        /> */}
                        <img
                          className="pc"
                          src="images/underbite-1.svg"
                          alt="underbite-1-img"
                        />
                        <img
                          src="images/placeholder.png"
                          alt="placeholder-img"
                        />
                      </div>
                      <p>Underbite</p>
                    </div>
                  </div>
                  <div
                    className={`dv ${
                      selectedItems.includes("overbite") ? "active" : ""
                    }`}
                    onClick={() =>
                      handleItemClick("overbite", "sec3", "Overbite")
                    }
                  >
                    <div>
                      <div className="img_cnt">
                        {/* <img
                          className="pc"
                          src="images/overbite.svg"
                          alt="overbite-img"
                        /> */}
                        <img
                          className="pc"
                          src="images/overbite-1.svg"
                          alt="overbite-1-img"
                        />
                        <img
                          src="images/placeholder.png"
                          alt="placeholder-img"
                        />
                      </div>
                      <p>Overbite</p>
                    </div>
                  </div>
                  <div
                    className={`dv ${
                      selectedItems.includes("crossbite") ? "active" : ""
                    }`}
                    onClick={() =>
                      handleItemClick("crossbite", "sec3", "Crossbite")
                    }
                  >
                    <div>
                      <div className="img_cnt">
                        {/* <img
                          className="pc"
                          src="images/crossbite.svg"
                          alt="crossbite-img"
                        /> */}
                        <img
                          className="pc"
                          src="images/crossbite-1.svg"
                          alt="crossbite-1-img"
                        />
                        <img
                          src="images/placeholder.png"
                          alt="placeholder-img"
                        />
                      </div>
                      <p>Crossbite</p>
                    </div>
                  </div>
                  <div
                    className={`dv ${
                      selectedItems.includes("no-issues") ? "active" : ""
                    }`}
                    onClick={() =>
                      handleItemClick(
                        "no-issues",
                        "sec3",
                        "I have no bite issues"
                      )
                    }
                  >
                    <div>
                      <p>I have no bite issues</p>
                    </div>
                  </div>
                </div>
              </div>
            </section>)}

            {/* <section id="sec4" className="section sec1">
              <div className="container">
                <div className="title center">
                  <h2>
                    Have you gone through any of these <span>procedures</span>{" "}
                    before?
                  </h2>
                </div>
                <div className="bx opt1">
                  <div
                    className={`dv ${
                      selectedItems.includes("braces") ? "active" : ""
                    }`}
                    onClick={() => handleItemClick("braces", "sec4", "Braces")}
                  >
                    <div>
                      <div className="img_cnt">
                        <img src="images/Braces.svg" alt="braces-img" />
                      </div>
                      <p>Braces</p>
                    </div>
                  </div>
                  <div
                    className={`dv ${
                      selectedItems.includes("root-canal") ? "active" : ""
                    }`}
                    onClick={() =>
                      handleItemClick("root-canal", "sec4", "Root Canal")
                    }
                  >
                    <div>
                      <div className="img_cnt">
                        <img src="images/Root_canal.svg" alt="root-canal-img" />
                      </div>
                      <p>Root Canal</p>
                    </div>
                  </div>
                  <div
                    className={`dv ${
                      selectedItems.includes("aligners") ? "active" : ""
                    }`}
                    onClick={() =>
                      handleItemClick("aligners", "sec4", "Aligners")
                    }
                  >
                    <div>
                      <div className="img_cnt">
                        <img src="images/Aligners.svg" alt="aligners-img" />
                      </div>
                      <p>Aligners</p>
                    </div>
                  </div>
                  <div
                    className={`dv ${
                      selectedItems.includes("implants") ? "active" : ""
                    }`}
                    onClick={() =>
                      handleItemClick("implants", "sec4", "Implants")
                    }
                  >
                    <div>
                      <div className="img_cnt">
                        <img src="images/Implants.svg" alt="implants-img" />
                      </div>
                      <p>Implants</p>
                    </div>
                  </div>
                  <div
                    className={`dv ${
                      selectedItems.includes("whitening") ? "active" : ""
                    }`}
                    onClick={() =>
                      handleItemClick("whitening", "sec4", "Whitening")
                    }
                  >
                    <div>
                      <div className="img_cnt">
                        <img src="images/Whitening.svg" alt="whitening-img" />
                      </div>
                      <p>Whitening</p>
                    </div>
                  </div>
                  <div
                    className={`dv ${
                      selectedItems.includes("none") ? "active" : ""
                    }`}
                    onClick={() => handleItemClick("none", "sec4", "none")}
                  >
                    <div>
                      <p>None</p>
                    </div>
                  </div>
                </div>
              </div>
            </section> */}

            {currentStep === 4 && (<section id="sec5" className="section sec1">
              <div className="container">
                <div className="title center">
                  <h2>
                    What is your <span>primary reason</span> for considering
                    aligners?
                  </h2>
                </div>
                <div className="bx opt2">
                  <div
                    className={`dv ${
                      selectedItems.includes("self-esteem") ? "active" : ""
                    }`}
                    onClick={() =>
                      handleItemClick(
                        "self-esteem",
                        "sec5",
                        "Boosting confidence and self-esteem"
                      )
                    }
                  >
                    Boosting confidence and self-esteem
                  </div>
                  <div
                    className={`dv ${
                      selectedItems.includes("misaligned") ? "active" : ""
                    }`}
                    onClick={() =>
                      handleItemClick(
                        "misaligned",
                        "sec5",
                        "Correcting misaligned teeth for improved oral health and better facial beauty."
                      )
                    }
                  >
                    Correcting misaligned teeth for improved oral health and
                    better facial beauty.
                  </div>
                  <div
                    className={`dv ${
                      selectedItems.includes("improving") ? "active" : ""
                    }`}
                    onClick={() =>
                      handleItemClick(
                        "improving",
                        "sec5",
                        "Improving speech clarity and pronunciation"
                      )
                    }
                  >
                    Improving speech clarity and pronunciation
                  </div>
                  <div
                    className={`dv ${
                      selectedItems.includes("straighten") ? "active" : ""
                    }`}
                    onClick={() =>
                      handleItemClick(
                        "straighten",
                        "sec5",
                        "Straighten teeth without being visible"
                      )
                    }
                  >
                    Straighten teeth without being visible
                  </div>
                  <div
                    className={`dv ${
                      selectedItems.includes("others") ? "active" : ""
                    }`}
                    onClick={() => handleItemClick("others", "sec5", "Others")}
                  >
                    Others
                  </div>
                </div>
              </div>
            </section>)}

            {currentStep === 5 && (<section id="sec6" className="section sec1">
              <div className="container">
                <div className="title center">
                  <h2>
                    How <span>old</span> are you?
                  </h2>
                </div>
                <div className="bx opt3">
                  <div
                    className={`dv ${
                      selectedItems.includes("20-25") ? "active" : ""
                    }`}
                    onClick={() =>
                      handleItemClick("20-25", "sec6", "20-25")
                    }
                  >
                    20-25
                  </div>
                  <div
                    className={`dv ${
                      selectedItems.includes("25-30") ? "active" : ""
                    }`}
                    onClick={() => handleItemClick("25-30", "sec6", "25-30")}
                  >
                    25-30
                  </div>
                  <div
                    className={`dv ${
                      selectedItems.includes("30-35") ? "active" : ""
                    }`}
                    onClick={() => handleItemClick("30-35", "sec6", "30-35")}
                  >
                    30-35
                  </div>
                  <div
                    className={`dv ${
                      selectedItems.includes("above-35") ? "active" : ""
                    }`}
                    onClick={() =>
                      handleItemClick("above-35", "sec6", "Above 35")
                    }
                  >
                    Above 35
                  </div>
                </div>
              </div>
            </section>)}

            {/* <section id="sec7" className="section sec1">
              <div className="container">
                <div className="title center">
                  <h2>
                    Upload a <span>selfie or a smiling picture</span> for better
                    assessment
                  </h2>
                  <div className="tx">Choose one or more photos (optional)</div>
                </div>
                <label className="selfie-img-label" for="selfie_img">
                  <span>{fileUploaded ? "File uploaded" : "Choose file"}</span>
                  <input
                    type="file"
                    name="selfie[]"
                    multiple="true"
                    id="selfie_img"
                    onChange={handleFileChange}
                    accept="image/*"
                  />
                </label>
              </div>
            </section> */}

            {currentStep === 6 && (<div className="landing">
              <div className="section sec1 new-sec1 smile-all-form">
                <div
                  className={`container right_content position-relative ${
                    showOtpVerifiedLoader ? "overflow-hidden" : ""
                  }`}
                >
                  {showOtpVerifiedLoader && <OverlayLoader />}

                  <div className="title center titles">
                    <h1 className="assesmemt-title">
                      Book Free <span>Orthodontist Consultation</span>
                      <span className="terms">*Offer valid only for Today</span>
                    </h1>

                    {/* <div className="sm_tx1">
                    Answer a few questions and avail a <br />
                    <span>free Orthodontist Consult</span> worth{" "}
                    <b>&#8377; 1500!</b>
                  </div> */}
                  </div>
                  <form
                    id="sec99"
                    className="assessment_form"
                    onSubmit={handleBookingForm}
                  >
                    {sucessMessage && (
                      <div className="alert alert-success" role="alert">
                        {sucessMessage}
                      </div>
                    )}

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
                        value={otpFormData.name}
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
                        value={otpFormData.phoneNumber}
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
                            value={otpFormData.city}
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
                                checked={otpFormData.isConsent2}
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
                        {sucessMessagequestion && (
                          <div
                            className="alert alert-success error"
                            role="alert"
                          >
                            {sucessMessagequestion}
                          </div>
                        )}
                        <button type="submit" className="shake-button">
                          {" "}
                          Book Now
                        </button>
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
                            value={otpFormData.otp}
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
                        <div className="fd5">
                          {verified ? (
                            <button disabled={true} onClick={handleResendClick}>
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
                                checked={otpFormData.isConsent2}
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
              </div>
            </div>)}
           

          </div>
        </>
      )}

      {/* <FooterLanding /> */}
    </>
  );
};

export default SmileTest;

//export default WithMindExpressionScript1(SmileTest);
