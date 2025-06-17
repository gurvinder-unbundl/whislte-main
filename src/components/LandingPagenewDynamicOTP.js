import React, { useEffect, useState, useRef,useMemo } from "react";
import { useLocation } from 'react-router-dom';
import FormCheckbox from "./FormCheckbox";
import FormInput from "./FormInput";
import OtpInput from "./OtpInput.js";
import HeaderLanding from "./layouts/HeaderLanding";
import Loading from "./Loading.js";

import axios from "axios";
import "../LandingPagenew.css";
import CardStyle1 from "./CardStyle1.js";
import CardStyle2 from "./CardStyle2";
import CardStyle3 from "./CardStyle3.js";
import CardStyle4 from "./CardStyle4";
import Faq from "./Faq.js";
import { Swiper, SwiperSlide } from "swiper/react";

// Import Swiper styles
import "swiper/css";
import "swiper/css/effect-fade";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "swiper/css/autoplay";
import { OverlayLoader } from "./OverlayLoader.js";
import CaptchaInput from "./CaptchaInput.js";
import { useNavigate } from "react-router-dom";
import ReactPlayer from "react-player";

import { Pagination, Navigation, Autoplay } from "swiper/modules";
import Form1Otp from "./Form1Otp.js";
import Form2Otp from "./Form2Otp.js";
import PageNotFound from "./PageNotFound.js";


const LandingPagenewOTP = () => {
  const [loading, setLoading] = useState(true);
  let [stateList, setStateList] = useState([]);
  let [cityList, setCityList] = useState([]);
  const [firstGallery, setFirstGallery] = useState([]);

  const [thirdGallery, setThirdGallery] = useState([]);
  const [galleryData, setGalleryData] = useState([]);
  const [videoUrl, setVideoUrl] = useState(null);
  const [popupVisible, setPopupVisible] = useState(false);
  const [sucessMessage, setSucessMessage] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [windowWidth, setWindowWidth] = useState(window.innerWidth);
  const [formId, setFormId] = useState("");
  const [errors, setErrors] = useState({});
  const navigate = useNavigate();
  const videoRef = useRef(null);
  const [phoneNumbers, setPhoneNumbers] = useState("1800 309 5252");
  const [showModal, setShowModal] = useState(false);
  const [modalHeading, setModalHeading] = useState("");
  const [modalButtonText, setModalButtonText] = useState("");
  const [showLocation, setShowLocation] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [productCategoryData, setProductCategoryData] = useState([]);
  const [isExist , setIsExist] = useState(null);
  const [tableName , setTableName] = useState(null);

  const [formData, setFormData] = useState({
    name: '',
    phoneNumber: '',
    captcha: '', // Add captcha to the formData state
  });
  const [formText, setFormText] = useState({
    form1: {
      position: "top",
      title: "Calculate Aligners Cost",
      buttonText: "Get a Cost Estimate"
    },
    form2: {
      position: "bottom",
      title: "Find a Clinic Near You",
      buttonText: "Search Now"
    },
    form3: {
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
  const [alignerBenefits, setAlignerBenefits] = useState({
    section1_title:'Why choose Aligners?',
    section1: '<ul><li>Nearly invisible, pain-free aligners</li><li>Easy to wear, with no food restrictions</li><li>Faster and superior results</li><li>Unlimited aligners till you achieve your dream smile*</li><li>Achieve your ideal smile & jawline</li></ul>',
    section2_title:'What is the Cost of Aligners?',
    section2: '<ul><li>The price of invisible aligners can vary based on several factors</li><li>Complexity of the case</li><li>Enhancements needed</li><li>Number of aligners required</li></ul>'
  })

  const [dynamicFaqs, setDynamicFaqs] = useState([]);


  let howAligners_sec = 35;

  const handleModal = (heading, buttonText, showLocation = false) => {
    setModalHeading(heading);
    setModalButtonText(buttonText);
    setShowLocation(showLocation);
    setShowModal(!showModal);
  };

  const stopPropagation = (e) => {
    e.stopPropagation();
  };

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

  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search);
    const DID = urlParams.get("DID");

    if (DID) {
      setPhoneNumbers(DID);
    }
  }, []);
  
  const BannerSlide = React.memo(({ data,windowWidth  }) => {
    const { image_url, mobile_img_url, img_title, img_alt_text } = data;
    // console.log("imagedata:", data)
    const title = "Media banner";
    const updatedSrc = windowWidth < 767 ? mobile_img_url : image_url;

    useEffect(() => {
      const image = new Image();
      image.onload = () => {
        // setLoading(false);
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
          src={ updatedSrc }
          alt={ img_alt_text }
          title={ img_title }
        />
      </div>
    );
  });

  const urlParams = new URLSearchParams(window.location.search);
const utmCampaign = urlParams.get('utm_campaign');

 

  // const getAllState = async () => {
  //   try {
  //     if (utmCampaign) {
  //       const cityData = await axios.get(
  //         `${process.env.REACT_APP_API_URL}smile-assessment-city`,
  //         {
  //           params: {
  //             landing_campaign: utmCampaign,
  //           },
  //         }
  //       );
  //       // const cityData = await axios.get(`http://localhost/whistlesite/backend/api/smile-assessment-city`, {
  //       //   params: {
  //       //     landing_campaign: utmCampaign
  //       //   }
  //       // });
  //       if(cityData.data.data[0]==null){
  //         const result = await axios.get(
  //           `${process.env.REACT_APP_API_URL}location`
  //         );
  //         const data = result.data.data;
  //         setStateList(data);
  //       }
  //       else{
  //         const parsedData = JSON.parse(cityData.data.data[0].city);
  //       if(parsedData==null){
  //         const result = await axios.get(
  //           `${process.env.REACT_APP_API_URL}location`
  //         );
  //         const data = result.data.data;
  //         setStateList(data);
  //       }
  //       else{
  //         const arr = [];
  //         parsedData.forEach((element) => {
  //           arr.push({ city: element });
  //         });
  //         setStateList(arr);
  //       }
  //       }
        
        
       
  //     } else {
  //       const result = await axios.get(
  //         `${process.env.REACT_APP_API_URL}location`
  //       );
  //       const data = result.data.data;
  //       setStateList(data);
  //     }
  //   } catch (error) {
  //     console.error("Error occured while fetching cities", error);
  //   }
  // };

  const onStateChange = async (event) => {
    try {
      const response = await axios.get(
        `${process.env.REACT_APP_API_URL}fetch-clinic/` + event.target.value
      );
      setCityList(response.data.data);
    } catch (error) {
      console.error("Error fetching cities:", error);
    }
  };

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
    finally{
      setLoading(false);
    }
  };
const getAllState = async (tableName) => {
    try {
       const result = await axios.get(
        `${process.env.REACT_APP_API_URL}fetch-cities`
      );
      const citiesData = result.data.data; 


      
      const cityDataResponse = await axios.get(
        `${process.env.REACT_APP_API_URL}smile-assessment-city`,
        {
          params: {
            landing_campaign: utmCampaign,
             table_name: tableName
          },
        }
      );  
       if(cityDataResponse.data.data==null || cityDataResponse.data.data[0].length===0) {
        setStateList(citiesData);
       }
       else{
       
        const cityData = cityDataResponse.data.data[0];
        let parsedCityList;
        if(cityDataResponse.data.data[0].city==="null"){
          setStateList(citiesData);
          
        }else{
          parsedCityList = JSON.parse(cityData.city); 

        }
      

      const filteredCities = citiesData.filter((cityObj) =>
        parsedCityList.includes(cityObj.state)
      );

      setStateList(filteredCities);
       }
      
     
    } catch (error) {
      console.error("Error fetching Cities:", error);
      

    }
  };

  const cardData = [
    {
      img: "/landingimg/cardstyle1a.png",
      head: "Top Orthodontists",
      content:
        "Treatment diagnosis, design and support by highly experienced Orthodontists.",
    },
    {
      img: "/landingimg/cardstyle1b.png",
      head: "Best Technology",
      content:
        "Most advanced 3-layer PU material & scanning technology for superior results",
    },
    {
      img: "/landingimg/cardstyle1c.png",
      head: "Unlimited Aligners*",
      content:
        "Your dream smile promised - no counting aligners, just results.",
    },
    {
      img: "/landingimg/cardstyle1d.png",
      head: "Clove Dental Partnership",
      content:
        "End-to-end care-access 510+ clinics for in-person care and support",
    },
  ];

  const card2Data = [

    {
      c2img: "/landingimg/c2img4.jpg",
      c2name: "Dr. Anubha, Orthodontist",
      c2exp: "12+ Years Experience",
    },
    {
      c2img: "/landingimg/c2img2.jpg",
      c2name: "Dr. Vidhi, Orthodontist",
      c2exp: "12+ Years Experience",
    },
    {
      c2img: "/landingimg/c2img7.jpg",
      c2name: "Dr. Ruchi, Orthodontist",
      c2exp: "8+ Years Experience",
    },

    {
      c2img: "/landingimg/c2img5.jpg",
      c2name: "Dr. Dhambika, Orthodontist",
      c2exp: "8+ Years Experience",
    },
  ];

  const card3Data = [
    {
      c3img: "/landingimg/crowding.png",
      c3head: "Crowding",
      c3content: "Teeth are too close together, causing misalignment.",
    },
    {
      c3img: "/landingimg/spacing.png",
      c3head: "Spacing",
      c3content:
        "Gaps between teeth due to missing teeth or smaller tooth size.",
    },
    {
      c3img: "/landingimg/overjet.png",
      c3head: "Overjet",
      c3content: "Upper front teeth protrude significantly over lower teeth.",
    },
    {
      c3img: "/landingimg/underbite.png",
      c3head: "Underbite",
      c3content: "Lower teeth extend past the upper teeth when biting down.",
    },
    {
      c3img: "/landingimg/crossbite.png",
      c3head: "Crossbite",
      c3content: "Upper teeth fit inside lower teeth when biting down.",
    },
    {
      c3img: "/landingimg/open.png",
      c3head: "Open Bite",
      c3content: "Upper and lower teeth do not touch when biting down.",
    },
  ];

  const card4Data = [
    {
      heading: "Gaps",
      image1: "landingimg/gap1a.png",
      image2: "landingimg/gap1b.png",
    },
    {
      heading: "Crokeed Teeth",
      image1: "landingimg/gap2a.png",
      image2: "landingimg/gap2b.png",
    },
    {
      heading: "Open Bite",
      image1: "landingimg/gap3a.png",
      image2: "landingimg/gap3b.png",
    },
    {
      heading: "Protruding Teeth",
      image1: "landingimg/gap4a.png",
      image2: "landingimg/gap4b.png",
    },
  ];

  // const points = [
  //   {
  //     heading: "SCAN",
  //     description:
  //       "We use an AI-powered scanner to take a detailed 3D image of your teeth.",
  //   },
  //   {
  //     heading: "DESIGN",
  //     description:
  //       "Our orthodontists design the smile plan, then we manufacture aligners",
  //   },
  //   {
  //     heading: "WEAR",
  //     description:
  //       "You wear your aligners as directed by our orthodontist(s)",
  //   },
  //   {
  //     heading: "MONITOR",
  //     description:
  //       "Clove & Whistle monitor your progress across the journey",
  //   },
  // ];

  const data = [
    { feature: "Free In-Clinic Consults", whistle: true, otherBrands: false },
    { feature: "Free Teeth Scan", whistle: true, otherBrands: false },
    { feature: "Easy to Complex Cases", whistle: true, otherBrands: false },
    { feature: "Transparent Pricing", whistle: true, otherBrands: false },
    { feature: "Unlimited Aligners", whistle: true, otherBrands: false },
    {
      feature: "Orthodontists Led Treatment",
      whistle: true,
      otherBrands: false,
    },
    { feature: "Advanced Aligner Material", whistle: true, otherBrands: false },
    { feature: "Movement Between Cities", whistle: true, otherBrands: false },
    { feature: "Faster Treatment Duration", whistle: true, otherBrands: false },
  ];

  const params = new URLSearchParams(window.location.search);
  const landing_campaign = params.get('utm_campaign')
  const [otp, setOtp] = useState(''); // Stores the generated OTP
const [enteredOtp, setEnteredOtp] = useState(''); // Stores the OTP entered by the user
const [timer, setTimer] = useState(0); // 2-minute timer
const [timerActive, setTimerActive] = useState(false); // Controls the timer
const [verified, setVerified] = useState(false); // Tracks if OTP is verified
const [showOtpVerifiedLoader, setShowOtpVerifiedLoader] = useState(false); // Shows loader during OTP verification
const [otpMessage, setOtpMessage] = useState(null); // Displays OTP-related messages
const [isSubmit, setIsSubmit] = useState(false); 
const [form1State, setForm1State] = useState({
  isSubmit: false,
  isSubmitting:false,
  enteredOtp: "",
  timer: 0,
  timerActive: false,
  otpMessage:null
});

const [form2State, setForm2State] = useState({
  isSubmit: false,
  isSubmitting:false,
  enteredOtp: "",
  timer: 0,
  timerActive: false,
  otpMessage:null

});
const [form4State, setForm4State] = useState({
  isSubmit: false,    // OTP flow active for form4?
  isSubmitting:false,
  enteredOtp: '',
  timer: 0,         // initial timer value
  timerActive: false,
  otpMessage:null

});
const [form3State, setForm3State] = useState({
  isSubmit: false,    // OTP flow active for form4?
  isSubmitting:false,
  enteredOtp: '',
  timer: 0,         // initial timer value
  timerActive: false,
  otpMessage:null

});

  const fetchData = async (tableName) => {
    try {
      setLoading(true);
      const galleryResponse = await axios.get(
        `${process.env.REACT_APP_API_URL}gallery`);
      // console.log(process.env.REACT_APP_API_URL, 'apiurl');


      const productCategoryResponse = await axios.get(
        `${process.env.REACT_APP_API_URL}categoryDataBySlug/aligners`);

      const thirdGallery = galleryResponse.data.data.filter(
        (item) => item.gallery_category_id === 32
      );
      // const firstGallery = galleryResponse.data.data.filter(
      //   (item) => item.id === 187 || item.id === 13
      // );
      const topData = await axios.get(`${process.env.REACT_APP_API_URL}landing-cost-sections`, {
        params: {
          utm_campaign: landing_campaign,
          table_name:  tableName
        }
      });

      // console.log ("This is the topData",topData);
      

      setGalleryData(galleryResponse.data.data);
      setProductCategoryData(productCategoryResponse.data.data[0]);
      setThirdGallery(thirdGallery);

      if (landing_campaign && topData?.status == 200 && topData?.data?.status == "success" && Array.isArray(topData?.data?.data) &&
  topData.data.data.length > 0) {

        // console.log("topdata:", topData)

        // Add images

        const imgs = [];
        if (topData.data.data[0]?.banner1) {
          imgs.push({
            image_url: 'https://backend.testblog.in/storage/app/' + topData.data.data[0].banner1,
            mobile_img_url: 'https://backend.testblog.in/storage/app/' + topData.data.data[0].bannermob1,
            img_title: "",
            img_alt_text: ""
          })
        }
        if (topData.data.data[0]?.banner2) {
          imgs.push({
            image_url: 'https://backend.testblog.in/storage/app/' + topData.data.data[0].banner2,
            mobile_img_url: 'https://backend.testblog.in/storage/app/' + topData.data.data[0].bannermob2,
            img_title: "",
            img_alt_text: ""
          })
        }
        if (topData.data.data[0]?.banner3) {
          imgs.push({
            image_url: 'https://backend.testblog.in/storage/app/' + topData.data.data[0].banner3,
            mobile_img_url: 'https://backend.testblog.in/storage/app/' + topData.data.data[0].bannermob3,
            img_title: "",
            img_alt_text: ""
          })
        }

        if (imgs.length > 0) {
          setFirstGallery(imgs);
        }
        else {
          const fGallery = galleryResponse.data.data.filter(
            (item) => item.id === 187);

          // console.log(fGallery, 'default banner');
          setFirstGallery(fGallery);
        }

        // Add form text
         if (topData.data.data[0].first_form && topData.data.data[0].second_form) {
          const topInfo = topData.data.data[0];
          const frmText = {
             form1: {
                position: topInfo.first_form === 'form1' ? 'top' : topInfo.second_form === 'form1' ? 'bottom' : 'top',
                title:
                  topInfo.first_form === 'form1'
                    ? topInfo.first_form_title || "Calculate Aligners Cost"
                    : topInfo.second_form === 'form1'
                    ? topInfo.second_form_title || "Calculate Aligners Cost"
                    : "Calculate Aligners Cost",
                buttonText:
                  topInfo.first_form === 'form1'
                    ? topInfo.first_form_button_text || "Calculate Aligners Cost"
                    : topInfo.second_form === 'form1'
                    ? topInfo.second_form_button_text || "Calculate Aligners Cost"
                    : "Calculate Aligners Cost"
              },
              form2: {
                position: topInfo.first_form === 'form2' ? 'top' : topInfo.second_form === 'form2' ? 'bottom' : 'bottom',
                title:
                  topInfo.first_form === 'form2'
                    ? topInfo.first_form_title || "Find a Clinic Near You"
                    : topInfo.second_form === 'form2'
                    ? topInfo.second_form_title || "Find a Clinic Near You"
                    : "Find a Clinic Near You",
                buttonText:
                  topInfo.first_form === 'form2'
                    ? topInfo.first_form_button_text || "Search Now"
                    : topInfo.second_form === 'form2'
                    ? topInfo.second_form_button_text || "Search Now"
                    : "Search Now"
              }
          }
          // console.log("frmText: ", frmText)
          setFormText({ ...formText, form1: frmText.form1, form2: frmText.form2 });
        }

        // update text of other 6 forms

        const formUpdates = {};

        for (let i = 3; i <= 8; i++) {
          const formPrefix = `f${i}_`;
          const title = topData.data.data[0][`${formPrefix}title`];
          const buttonText = topData.data.data[0][`${formPrefix}button_text`];
          const clickText = topData.data.data[0][`${formPrefix}click_text`];

          if (
            title &&
            buttonText &&
            clickText &&
            title.trim() !== '' &&
            buttonText.trim() !== '' &&
            clickText.trim() !== ''
          ) {
            formUpdates[`form${i}`] = {
              title,
              buttonText,
              clickText
            };
          }
        }
        // Add cost form text
        if (topData.data.data[0].cost_form_title && topData.data.data[0]?.cost_form_title !== '') {
          formUpdates['cost_form_title'] = topData.data.data[0].cost_form_title;
        }
        if (topData.data.data[0].cost_form_button_text && topData.data.data[0]?.cost_form_button_text !== '') {
          formUpdates['cost_form_button_text'] = topData.data.data[0].cost_form_button_text;
        }

        if (Object.keys(formUpdates).length > 0) {
          setFormText(prevFormText => ({
            ...prevFormText,
            ...formUpdates
          }));
        }
        // console.log("formUpdates: ", formUpdates);

        // why and what text
        let title1 = topData.data.data[0].section1_title || null;
        let ul = topData.data.data[0].section1_details || null;
        let title2 = topData.data.data[0].section2_title || null;
        let ul2 = topData.data.data[0].section2_details || null;

        if (ul || ul2 || title1 || title2) {

          setAlignerBenefits({
            section1_title: title1 || alignerBenefits.section1_title,
            section1: ul || alignerBenefits.section1,
            section2_title: title2 || alignerBenefits.section2_title,
            section2: ul2 || alignerBenefits.section2
          });
        }

        // Set Dynamic faqs
        let faqs = [];
        if (
          topData?.data?.data?.[0]?.faq_q1 !== '' &&
          topData?.data?.data?.[0]?.faq_ans1 !== ''
        ) {
          faqs.push({ question: topData.data.data[0].faq_q1, answer: topData.data.data[0].faq_ans1 })
        }
        if (
          topData?.data?.data?.[0]?.faq_q2 !== '' &&
          topData?.data?.data?.[0]?.faq_ans2 !== ''
        ) {
          faqs.push({ question: topData.data.data[0].faq_q2, answer: topData.data.data[0].faq_ans2 })
        }
      //  console.log('dyfaq: ', faqs);
        setDynamicFaqs(faqs);

      }else {
        const fGallery = galleryResponse.data.data.filter((item) => item.id === 187);

        // console.log(fGallery, 'default banner1');
        setFirstGallery(fGallery);

      }
    } catch (error) {
      console.error("Error fetching data:", error);
    } finally {
      setLoading(false);
    }
  };
  // Function to handle opening the video popup
  const openPopupVideo = (url) => {
    setVideoUrl(url);
    setPopupVisible(true);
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
  useEffect(() => {
    if (form1State.isSubmit && form1State.timerActive) {
      const intervalId1 = setInterval(() => {
        setForm1State((prevState) => {
          if (prevState.timer === 0) {
            clearInterval(intervalId1);
            return { ...prevState, timer: 0, timerActive: false };
          } else {
            return { ...prevState, timer: prevState.timer - 1 };
          }
        });
      }, 1000);
      return () => clearInterval(intervalId1);
    }
  }, [form1State.isSubmit, form1State.timerActive]);

  useEffect(() => {
    if (form2State.isSubmit && form2State.timerActive) {
      const intervalId2 = setInterval(() => {
        setForm2State((prevState) => {
          if (prevState.timer === 0) {
            clearInterval(intervalId2);
            return { ...prevState, timer: 0, timerActive: false };
          } else {
            return { ...prevState, timer: prevState.timer - 1 };
          }
        });
      }, 1000);
      return () => clearInterval(intervalId2);
    }
  }, [form2State.isSubmit, form2State.timerActive]);
  useEffect(() => {
    if (form3State.isSubmit && form3State.timerActive) {
      const intervalId3 = setInterval(() => {
        setForm3State((prevState) => {
          if (prevState.timer === 0) {
            clearInterval(intervalId3);
            return { ...prevState, timer: 0, timerActive: false };
          } else {
            return { ...prevState, timer: prevState.timer - 1 };
          }
        });
      }, 1000);
      return () => clearInterval(intervalId3);
    }
  }, [form3State.isSubmit, form3State.timerActive]);
  useEffect(() => {
    if (form4State.isSubmit && form4State.timerActive) {
      const intervalId4 = setInterval(() => {
        setForm4State((prevState) => {
          if (prevState.timer === 0) {
            clearInterval(intervalId4);
            return { ...prevState, timer: 0, timerActive: false };
          } else {
            return { ...prevState, timer: prevState.timer - 1 };
          }
        });
      }, 1000);
      return () => clearInterval(intervalId4);
    }
  }, [form4State.isSubmit, form4State.timerActive]);
  


  useEffect(() => {
    const handleCanPlayThrough = () => {
      if (videoRef.current && popupVisible) {
        videoRef.current
          .play()
          .then(() => {
            // console.log("Video started playing");
          })
          .catch((error) => {
            console.error("Video playback failed: ", error.message);
          });
      }
    };

    videoRef.current?.addEventListener("canplaythrough", handleCanPlayThrough);
    return () => {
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
  const handleVerifyOtp = async (event) => {
    event.preventDefault();
    const formElement = event.target.closest("form");
const formId = formElement ? formElement.id : null;

    setShowOtpVerifiedLoader(true);
  
    try {
      // Validate OTP input first
      if (!enteredOtp.trim()) {
        setErrors((prevErrors) => ({
          ...prevErrors,
          otp: "OTP is required",
        }));
        setShowOtpVerifiedLoader(false);
        return;
      } 
      // Compare the entered OTP with the stored OTP
      if (enteredOtp === otp) {
        setOtpMessage("OTP Verified");
        setVerified(true);
        setTimeout(() => {
          setForm1State((prev) => ({ ...prev, timer: 0, timerActive: false,isSubmit:false,isSubmitting:true,otpMessage:null}));
          setForm2State((prev) => ({ ...prev, timer: 0, timerActive: false,isSubmit:false,isSubmitting:true,otpMessage:null}));
          setForm3State((prev) => ({ ...prev, timer: 0, timerActive: false,isSubmit:false,isSubmitting:true,otpMessage:null}));
          setForm4State((prev) => ({ ...prev, timer: 0, timerActive: false,isSubmit:false,isSubmitting:true,otpMessage:null}));
        }, 0);
        
        // setTimerActive(false);
        // Validate city & fetch state

      if((formId=="form2" || formId=="form4") && formData.state) {
        const selectedState = stateList.find((item) => item.city === Number(formData.state));
          formData.state = selectedState.state;
        }
      
  
        // Prepare final data for submission using stored formData
        const urlParams = new URLSearchParams(window.location.search);
         const locName = urlParams.get("loc");
        const dataToSend = {
          name: formData.name,
          mobile: formData.phoneNumber,
          city: formData.city || "",
          state: formData.state || "",
          coupon: formData.coupon || "",
          utm_source: urlParams.get("utm_source"),
          utm_medium: urlParams.get("utm_medium"),
          utm_campaign: urlParams.get("utm_campaign"),
          loc: locName,
          gad_source: urlParams.get("gad_source"),
          gclid: urlParams.get("gclid"),
          utm_term: urlParams.get("utm_term"),
          verify_user: formData.otp || "",
          form_type: "landing_page",
          corporate: null,
          form_id: event.target.id, // or use the previously stored formId
        };
  
        // console.log("Final submission data:", dataToSend);
          let endPoint = 'alignerLandingNew';
      if(tableName === "dynamic_campaign_table"){
       endPoint = 'alignerLandingNewDynamic';
      }
  
        // Final submission API call
        const finalResponse = await axios.post(
          `${process.env.REACT_APP_API_URL}${endPoint}`,
          dataToSend,
          { headers: { "Content-Type": "application/json" } }
        );
  
        if (finalResponse.status === 201) {
          setSucessMessage("Booking Data has been successfully added");
          setTimeout(() => {
            navigate("/thank-you");
            setSucessMessage(null);
          }, 1000);
        } else {
          console.error("Failed to submit form: ", finalResponse.status);
          setSucessMessage("Submission failed, please try again");
          setTimeout(() => {
            navigate("/thank-you");
            setSucessMessage(null);
          }, 1000);
        }
      } else {
        setOtpMessage("OTP Verification Failed");
        
        setTimeout(() => {
          if (formId === 'form1') {
            setForm1State(prev => ({
              ...prev,
              otpMessage: "OTP Verification Failed"
            }));
          } else if (formId === 'form2') {
            setForm2State(prev => ({
              ...prev,
              otpMessage: "OTP Verification Failed"
            }));
          } else if (formId === 'form3') {
            setForm3State(prev => ({
              ...prev,
              otpMessage: "OTP Verification Failed"
            }));
          } else if (formId === 'form4') {
            setForm4State(prev => ({
              ...prev,
              otpMessage: "OTP Verification Failed"
            }));
          }
        }, 0);
        
        setTimeout(() => {
          setOtpMessage(null);
          if (formId === 'form1') {
            setForm1State(prev => ({
              ...prev,
              otpMessage: null
            }));
          }
          if (formId === 'form2') {
            setForm2State(prev => ({
              ...prev,
              otpMessage: null
            }));
          }
          if (formId === 'form3') {
            setForm3State(prev => ({
              ...prev,
              otpMessage: null
            }));
          }
          if (formId === 'form4') {
            setForm4State(prev => ({
              ...prev,
              otpMessage: null
            }));
          }
        },3000);
      }
      
      
  } catch (error) {
      console.error("Error verifying OTP: ", error);
      setOtpMessage("OTP Verification Failed");
      setTimeout(() => {
        setOtpMessage(null);
      }, 3000);
    } finally {
      setShowOtpVerifiedLoader(false);
    }
  };
  //  console.log("otp message",otpMessage);

  const handleResendClick = async (event) => {
    event.preventDefault();
    const formId = event.target.form ? event.target.form.id : null;
  
    setShowOtpVerifiedLoader(true);
  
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
        setOtpMessage("OTP resent successfully");
        setTimer(120); // Reset timer
        setTimerActive(true);
        if (formId === "form1") {
          setForm1State(prev => ({
            ...prev,
            timer: 30, 
            timerActive: true,
          }));
        } else if (formId === "form2") {
          setForm2State(prev => ({
            ...prev,
            timer: 30,
            timerActive: true,
          }));
        }
        else if (formId === "form4") {
          setForm4State(prev => ({
            ...prev,
            timer: 30,
            timerActive: true,
          }));
        }
        else if (formId === "form3") {
          setForm3State(prev => ({
            ...prev,
            timer: 30,
            timerActive: true,
          }));
        }
        setTimeout(() => {
          setOtpMessage(null);
        }, 3000);
      } else {
        setOtpMessage("Failed to resend OTP");
        console.error("Failed to resend OTP: ", resendResult.status);
        setTimeout(() => {
          setOtpMessage(null);
        }, 1000);
      }
    } catch (error) {
      console.error("Error resending OTP: ", error);
      setOtpMessage("Failed to resend OTP");
      setTimeout(() => {
        setOtpMessage(null);
      }, 1000);
    } finally {
      setShowOtpVerifiedLoader(false);
    }
  };

  // const handleFormSubmit = async (e) => {
  //   e.preventDefault();
  //   setIsSubmitting(true);
  
  //   try {
  //     const formId = e.target.id;
  //     const newErrors = errors[formId] || {};
  //     const data = new FormData(e.target);
  //     const formData = Object.fromEntries(data.entries());
  
  //     console.log("Form Data Before Processing:", formData);
  
  //     // Validate name
  //     if (!formData.name || formData.name.trim() === "") {
  //       newErrors.name = "Name is required";
  //     }
  
  //     // Validate phone number
  //     if (!formData.phoneNumber || formData.phoneNumber.trim() === "") {
  //       newErrors.phoneNumber = "Phone number is required";
  //     } else if (!/^\d{10}$/.test(formData.phoneNumber)) {
  //       newErrors.phoneNumber = "Phone number must be 10 digits";
  //     } else if (!/^[6-9][0-9]{9}$/.test(formData.phoneNumber)) {
  //       newErrors.phoneNumber = "Invalid phone number";
  //     }
  
  //     // Validate city & fetch state
  //     if (!formData.city && formId=="form2") {
  //       newErrors.city = "City is required";
  //     } else {
  //       const selectedState = stateList.find((item) => item.city == formData.state);
        
  //       if (!selectedState && formId=="form2") {
  //         console.error("State not found for city:", formData.city);
  //         newErrors.state = "Invalid city selection";
  //       } else {
  //         if(formId=="form2")
  //         formData.state = selectedState.state;
  //       }
  //     }
  
  //     // Validate checkbox
  //     if (!formData.isConsent1) {
  //       newErrors.isConsent1 = "Please confirm that you are not a robot";
  //     }
  
  //     // If there are validation errors, stop form submission
  //     if (Object.keys(newErrors).length > 0) {
  //       console.error("Validation Errors:", newErrors);
  //       setErrors((prevErrors) => ({ ...prevErrors, [formId]: newErrors }));
  //       setIsSubmitting(false);
  //       return;
  //     }
  
  //     // Capture UTM parameters
  //     const urlParams = new URLSearchParams(window.location.search);
  //     const dataToSend = {
  //       name: formData.name,
  //       mobile: formData.phoneNumber,
  //       city: formData.city || "",
  //       state: formData.state || "",
  //       coupon: formData.coupon || "",
  //       utm_source: urlParams.get("utm_source"),
  //       utm_medium: urlParams.get("utm_medium"),
  //       utm_campaign: urlParams.get("utm_campaign"),
  //       gad_source: urlParams.get("gad_source"),
  //       gclid: urlParams.get("gclid"),
  //       utm_term: urlParams.get("utm_term"),
  //       verify_user: formData.captcha || "",
  //       form_type: "landing_page",
  //       corporate: null,
  //       form_id: formId,
  //     };
  
  //     console.log("Submitting Data:", dataToSend);
  //     // return;
  
  //     // API Request
  //     try {
  //       const response = await axios.post(`${process.env.REACT_APP_API_URL}alignerLandingNew`, dataToSend, {
  //         headers: { "Content-Type": "application/json" },
  //       });
  
  //       console.log("API Response:", response);
  
  //       if (response.status === 201) {
  //         setSucessMessage("Booking Data has been successfully added");
  //         setTimeout(() => {
  //           navigate("/thank-you");
  //           setSucessMessage(null);
  //         }, 1000);
  //       } else {
  //         console.error("Failed to submit form: ", response.status);
  //         setSucessMessage("Booking Data has been successfully added");
  //         setTimeout(() => {
  //           navigate("/thank-you");
  //           setSucessMessage(null);
  //         }, 1000);
  //       }
  //     } catch (apiError) {
  //       console.error("API Error:", apiError);
  //       setSucessMessage("Booking Data has been successfully added");
  //       setTimeout(() => {
  //         navigate("/thank-you");
  //         setSucessMessage(null);
  //       }, 1000);
       
  //     }
  
  //   } catch (error) {
  //     console.error("Unexpected Error:", error);
  //     setSucessMessage("Booking Data has been successfully added");
  //     setTimeout(() => {
  //       navigate("/thank-you");
  //       setSucessMessage(null);
  //     }, 1000);
  //     console.error("Error submitting form: ", error);
  //   } finally {
  //     setIsSubmitting(false);
  //   }
  // };
  
  const handleFormSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
  
    try {
      const formId = e.target.id;
      const newErrors = { ...errors[formId] } || {};
      const data = new FormData(e.target);
      const tempFormData = Object.fromEntries(data.entries());
  
      // Validate required fields
      if (!tempFormData.name || tempFormData.name.trim() === "") {
        newErrors.name = "Name is required";
      }
      if (!tempFormData.phoneNumber || tempFormData.phoneNumber.trim() === "") {
        newErrors.phoneNumber = "Phone number is required";
      } else if (!/^\d{10}$/.test(tempFormData.phoneNumber)) {
        newErrors.phoneNumber = "Phone number must be 10 digits";
      } else if (!/^[6-9][0-9]{9}$/.test(tempFormData.phoneNumber)) {
        newErrors.phoneNumber = "Invalid phone number";
      }
  
      // If any errors exist, update error state and halt submission
      if (Object.keys(newErrors).length > 0) {
        setErrors((prevErrors) => ({ ...prevErrors, [formId]: newErrors }));
        setIsSubmitting(false);
        return;
      }
  
      // Store the form data in state so you can use it later when submitting the final data
      setFormData(tempFormData);
  
      // Send OTP request
      const otpResponse = await axios.post(
        `${process.env.REACT_APP_API_URL}sendOtpRequest`,
        {
          name: tempFormData.name,
          mobile: tempFormData.phoneNumber,
        },
        {
          headers: { "Content-Type": "application/json" },
        }
      );
  
      if (otpResponse.status === 201) {
        // Store the OTP returned from the API
        setOtp(otpResponse.data?.data?.otp);
        setSucessMessage("OTP sent successfully");
        if (formId === 'form1') {
          setForm1State(prev => ({
            ...prev,
            isSubmit: true,       // Activate OTP input for form1
            timer: 30,           // Set OTP timer (in seconds)
            timerActive: true,    // Enable timer-related buttons
            enteredOtp: '',       // Clear any previous OTP
          }));
        } else if (formId === 'form2') {
          setForm2State(prev => ({
            ...prev,
            isSubmit: true,
            timer: 30,
            timerActive: true,
            enteredOtp: '',
          }));
        }
        else if (formId === 'form4') {
          setForm4State(prev => ({
            ...prev,
            isSubmit: true,
            timer: 30,
            timerActive: true,
            enteredOtp: '',
          }));
        }
        else if (formId === 'form3') {
          setForm3State(prev => ({
            ...prev,
            isSubmit: true,
            timer: 30,
            timerActive: true,
            enteredOtp: '',
          }));
        }
        setTimeout(() => {
          setSucessMessage(null);
        }, 1000);
      } else {
        setSucessMessage("Failed to send OTP");
        console.error("Failed to send OTP: ", otpResponse.status);
        setTimeout(() => {
          setSucessMessage(null);
        }, 1000);
      }
    } catch (error) {
      setSucessMessage("Failed to send OTP");
      console.error("Error sending OTP: ", error);
      setTimeout(() => {
        setSucessMessage(null);
      }, 1000);
    } finally {
      setIsSubmitting(false);
    }
  };
  
  const slides = useMemo(() => {
    return firstGallery.map((data, index) => (
      <SwiperSlide key={data.id}>
        <BannerSlide key={index} data={data} windowWidth={windowWidth}  />
      </SwiperSlide>
    ));
  }, [firstGallery,windowWidth]);
  const handleInputChange = (event) => {
    let { name, value, checked } = event.target;
    const formId = event.target.form.id;  
    const newErrors = errors[formId] || {};  

    // Validate phone number (digits only)
    if (name === "phoneNumber") {
      value = value.replace(/[^0-9]/g, "");
      if (value.length > 0) {
        if (!/^\d{10}$/.test(value)) {
          newErrors[name] = "Phone number must be 10 digits";
        } else if (!/^[6-9][0-9]{9}$/.test(value)) {
          newErrors[name] = "Invalid phone number";
        } else {
          delete newErrors[name];
        }
      } else {
        newErrors[name] = "Phone number is required";
      }
    }

    // Validate name (letters and spaces only)
    if (name === "name") {
      if (!/^[a-zA-Z\s]*$/.test(value)) {
        newErrors[name] = "Name can only contain letters and spaces";
      } else if (!value.trim()) {
        newErrors[name] = "Name is required";
      } else {
        delete newErrors[name];
      }
    }

    // Validate captcha
    if (name === "captcha") {
      if (!value.trim()) {
        newErrors[name] = "Captcha is required";
      } else if (value.trim() !== formData.captcha) {
        newErrors[name] = "Captcha does not match";
      } else {
        delete newErrors[name];
      }
    }

    // Special handling for OTP input: capture the OTP value
  if (name === "otp") {
    setEnteredOtp(value);  
    if (!value.trim() || value==="") {
      newErrors[name] = "OTP is required";
  } else if (!/^\d{6}$/.test(value)) { // Assuming OTP is 6 digits
      newErrors[name] = "OTP must be a 6-digit number";
  } else {
      delete newErrors[name];
  }
  }

    // Validate consent checkbox
    if (name === "isConsent1") {
      if (!checked) {
        newErrors[name] = "Please confirm that you are not a robot";
      } else {
        delete newErrors[name];
      }
    }



    // Set the updated errors for this specific form
    setErrors((prevErrors) => ({
      ...prevErrors,
      [formId]: newErrors,
    }));

    // Update the form data
    setFormData((prevData) => ({
      ...prevData,
      [name]: name === "isConsent1" ? checked : value,
    }));
  };


  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth > 768) {
        setIsMobile(false);
      } else {
        setIsMobile(true);
      }
      setWindowWidth(window.innerWidth);
    };
    handleResize();

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

 
   useEffect(() => {
     const initializeData = async () => {
       setLoading(true);
        const tbl = await isCampaignExist();
       await Promise.all([fetchData(tbl), getAllState(tbl)]);
       generateFormId();
     };
     initializeData();
   }, []);
   
  return (
    <>
      <HeaderLanding />
      { loading || isExist === null ? (
        <Loading />
      ) : isExist === false ? (<PageNotFound />): (
        <>
          { popupVisible && (
            <div className="popup_video">
              <div className="dv">
                <div className="cl" onClick={ closePopupVideo }>
                  <img src="images/btn_close.svg" alt="close-img" />
                </div>
                <ReactPlayer
                  url={ videoUrl }
                  playing={ popupVisible }
                  controls
                  width="100%"
                  height="100%"
                />
              </div>
            </div>
          ) }
          { popupVisible }

          <section class="topbanner">
            <Swiper
              pagination={ {
                clickable: true,
              } }
              modules={ [Navigation, Pagination, Autoplay] }
              loop={ true }
              autoplay={ true }
              speed={ 2000 }
              breakpoints={ {
                0: {
                  slidesPerView: 1,
                  spaceBetween: 16,
                }
              } }
              className="mySwiper"
            >
              {slides}
            </Swiper>
            <div class="container"></div>
            <div id="sec99"></div>
          </section>
          { formText && formText?.form1?.position == "top" ? <Form1Otp formText={ formText } handleFormSubmit={ handleFormSubmit } sucessMessage={ sucessMessage } errors={ errors } handleInputChange={ handleInputChange } isSubmitting={ form1State.isSubmitting } isSubmit={form1State.isSubmit} handleVerifyOtp={handleVerifyOtp} setEnteredOtp={setEnteredOtp} timer={form1State.timer} timerActive={form1State.timerActive} handleResendClick={handleResendClick} otpMessage={form1State.otpMessage} /> : "" }
          { formText && formText?.form2?.position == "top" ? <Form2Otp formText={ formText } handleFormSubmit={ handleFormSubmit } sucessMessage={ sucessMessage } errors={ errors } handleInputChange={ handleInputChange } isSubmitting={ form2State.isSubmitting }  isSubmit={form2State.isSubmit}  onStateChange={ onStateChange } stateList={ stateList } cityList={ cityList } handleVerifyOtp={handleVerifyOtp} setEnteredOtp={setEnteredOtp} timer={form2State.timer} timerActive={form2State.timerActive} handleResendClick={handleResendClick} otpMessage={form2State.otpMessage}  /> : "" }
          <section className="lp2-sec2">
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
                  <h3>600+</h3>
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
          </section>
          { alignerBenefits && <section className="lp2-sec3">
            <div class="lp2-s3-container inline-space-lp2">
              <div class="s3-box">
                <h3>{ alignerBenefits.section1_title }</h3>
                <div dangerouslySetInnerHTML={ { __html: alignerBenefits.section1 } } />
              </div>
              <div class="s3-box">
                <h3>{ alignerBenefits.section2_title }</h3>
                <div dangerouslySetInnerHTML={ { __html: alignerBenefits.section2 } } />
              </div>
            </div>
          </section> }
          { formText && formText?.form1?.position == "bottom" ? <Form1Otp formText={ formText } handleFormSubmit={ handleFormSubmit } sucessMessage={ sucessMessage } errors={ errors } handleInputChange={ handleInputChange } isSubmitting={ form1State.isSubmitting } isSubmit={form1State.isSubmit} handleVerifyOtp={handleVerifyOtp} setEnteredOtp={setEnteredOtp} timer={form1State.timer} timerActive={form1State.timerActive} handleResendClick={handleResendClick} otpMessage={form1State.otpMessage} /> : "" }
          { formText && formText?.form2?.position == "bottom" ? <Form2Otp formText={ formText } handleFormSubmit={ handleFormSubmit } sucessMessage={ sucessMessage } errors={ errors } handleInputChange={ handleInputChange } isSubmitting={ form2State.isSubmitting }  isSubmit={form2State.isSubmit}  onStateChange={ onStateChange } stateList={ stateList } cityList={ cityList } handleVerifyOtp={handleVerifyOtp} setEnteredOtp={setEnteredOtp} timer={form2State.timer} timerActive={form2State.timerActive} handleResendClick={handleResendClick} otpMessage={form2State.otpMessage} /> : "" }

          <section className="lp2-sec5">
            <h2 className="inline-space-lp2">Why Whistle?</h2>
            <div className="cardbox-wrapper inline-space-lp2">
              { cardData.map((card, index) => (
                <CardStyle1
                  key={ index }
                  img={ card.img }
                  head={ card.head }
                  content={ card.content }
                  firstText="Before"
                  secondText="After"
                />
              )) }
            </div>
          </section>
          <section className="lp2-sec13">
            <div className="comparison-table">
              <h2>Whistle Vs Other Brands</h2>
              <div className="table-wrap">
                <table>
                  <thead>
                    <tr>
                      <th>Features</th>
                      <th className="column2">
                        <img
                          src="/landingimg/whistle-logo.png"
                          alt="brand logo"
                          width={ "100px" }
                        />
                      </th>
                      <th>Other Brands</th>
                    </tr>
                  </thead>
                  <tbody>
                    { data.map((item, index) => (
                      <tr key={ index }>
                        <td>{ item.feature }</td>
                        <td className="column2">
                          { item.whistle ? (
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
                          ) }
                        </td>
                        <td>
                          { item.otherBrands ? (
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
                          ) }
                        </td>
                      </tr>
                    )) }
                  </tbody>
                </table>
              </div>
            </div>
          </section>
          <section className="lp2-sec6">
            <div className="form-img-wrap inline-space-lp2">
              <div className="form-img">
                <img
                  src="/landingimg/imageform.png"
                  alt="Checkup"
                  width="100%"
                  height="auto"
                />
              </div>
              <form
                id="form3"
                className="lp2-form3"
                onSubmit={ handleFormSubmit }
              >
                { sucessMessage && (
                  <div className="alert alert-success" role="alert">
                    { sucessMessage }
                  </div>
                ) }
                <h3>{ formText.cost_form_title }</h3>
                <FormInput name="name" placeholder="Full Name" error={ errors.form3?.name } onChange={ handleInputChange } />
                <FormInput name="phoneNumber" placeholder="Mobile Number" error={ errors.form3?.phoneNumber } onChange={ handleInputChange } />
                <OtpInput
          name="otp"
          placeholder="Enter OTP"
          value={enteredOtp}
          onChange={handleInputChange}
          error={errors.form3?.otp}
          disabled={!form3State.isSubmit}  
          otpMessage={form3State.otpMessage}
          timer={form3State.timer}
        />
        <FormCheckbox
          name="isConsent1"
          text="I hereby consent to receive calls / messages from Whistle and its partners and override DND settings."
        />
        <div className="lp2-submit">
          
          {!form3State.isSubmit ? (
            <button disabled={form3State.isSubmitting}>
                            {form3State.isSubmitting?"Please Wait...":formText.cost_form_button_text}
            </button>
          ) : (
            // Otherwise, show OTP action buttons
            <div className="otp-buttons">
              <button
                type="button"
                disabled={form3State.timerActive}
                onClick={handleResendClick}
              >
                Resend OTP
              </button>
              <button
                type="submit"
                disabled={!form3State.timerActive}
                onClick={handleVerifyOtp}
              >
                Verify OTP
              </button>
            </div>
          )}
        </div>
              </form>
            </div>
          </section>
          <section className="lp2-sec7">
            <div className="content-card-wrap">
              <div className="ortho-content">
                <h2>We are Doctor-led, not direct-to-customers</h2>
                <p>
                  We don't offer direct-to-customer invisible aligners. We treat
                  you in a Dental clinic with an Orthodontist. Aligners are just
                  the beginning; we ensure comprehensive treatment in over 450+
                  clinics nationwide.
                </p>
                { !isMobile && (
                  <button
                    onClick={ () =>
                      handleModal(formText.form3.title, formText.form3.buttonText)
                    }
                  >
                    { formText.form3.clickText }
                  </button>
                ) }
              </div>
              <div className="card2-wrap">
                { card2Data.map((card, index) => (
                  <CardStyle2
                    key={ index }
                    c2img={ card.c2img }
                    c2name={ card.c2name }
                    c2exp={ card.c2exp }
                  />
                )) }
              </div>
              { isMobile && (
                <div className="ortho-content">
                  <button
                    onClick={ () =>
                      handleModal(formText.form3.title, formText.form3.buttonText)
                    }
                  >
                    { formText.form3.clickText }
                  </button>
                </div>
              ) }
            </div>
          </section>
          <section className="lp2-sec8">
            <div className="content-card-wrap inline-space-lp2">
              <div className="ortho-content lp2-sec8-heading">
                <h2>Results You'll Love</h2>
              </div>
              <div className="card-list-container">
                { card4Data.map((card, index) => (
                  <CardStyle4
                    key={ index }
                    heading={ card.heading }
                    image1={ card.image1 }
                    image2={ card.image2 }
                    firstText="Before"
                    secondText="After"
                  />
                )) }
              </div>
            </div>
          </section>
          <section className="lp2-sec9">
            <div className="sec9-content-wrap inline-space-lp2">
              <div className="difference-content">
                <h2 className="diff-heading">The Whistle Difference</h2>
                <div className="point">
                  <img src="landingimg/point.svg" alt="point" />
                  <div className="point-content">
                    <p className="point-heading">Next-Gen</p>
                    <p className="point-desc">
                      Crafted with top-notch 3D printing, CNC technology & highest quality PU material
                    </p>
                  </div>
                </div>
                <div className="point">
                  <img src="landingimg/point2.svg" alt="point" />
                  <div className="point-content">
                    <p className="point-heading">Hassle-Free</p>
                    <p className="point-desc">
                      Predictable, comfortable & lifestyle-friendly for an easy
                      smile transformation.
                    </p>
                  </div>
                </div>
                <div className="point">
                  <img src="landingimg/point3.svg" alt="point" />
                  <div className="point-content">
                    <p className="point-heading">Transparent Pricing</p>
                    <p className="point-desc">
                      Everything's included – from scans to aligners, doctor
                      consults, and retainers – no hidden costs.
                    </p>
                  </div>
                </div>
                <button
                  onClick={ () =>
                    handleModal(
                      formText.form4.title,
                      formText.form4.buttonText
                    )
                  }
                  className="diff-callback-btn"
                >
                  { formText.form4.clickText }
                </button>
              </div>
              <div className="diff-image-container">
                <img
                  className="diff-image"
                  src="landingimg/diff-image.png"
                  alt="img"
                  width={ "100%" }
                />
              </div>
            </div>
          </section>
          <section className="lp2-sec10">
            <div className="inline-space-lp2">
              <h2>What can Whistle Aligners Treat?</h2>
              <div className="cardBox3-wrapper">
                { card3Data.map((card, index) => (
                  <CardStyle3
                    key={ index }
                    c3img={ card.c3img }
                    c3head={ card.c3head }
                    c3content={ card.c3content }
                  />
                )) }
              </div>
              <div className="sec10-btn-wrap">
                <button
                  onClick={ () =>
                    handleModal(
                      formText.form5.title,
                      formText.form5.buttonText
                    )
                  }
                >
                  { formText.form5.clickText }
                </button>
              </div>
            </div>
          </section>
          <section class="hp_sec4">
            <div class="container">
              <div class="title">
                <h2>
                  Happy <span>Smilers!</span>
                </h2>
                {/* <h2
                      dangerouslySetInnerHTML={{
                        __html: productCategoryData?.sec6_monial_head,
                      }}
                    />
                    <h3>{productCategoryData?.sec6_monial_subhead} </h3> */}
              </div>
              <div className="swiper-container-wrapper">
                <Swiper
                  pagination={ {
                    clickable: true,
                  } }
                  loop={ false }
                  breakpoints={ {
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
                  } }
                  className="mySwiper"
                >
                  { thirdGallery.map((data) => (
                    <SwiperSlide key={ data.id }>
                      <div className="item">
                        <div className="pc">
                          <img
                            src={ data?.mobile_img_url }
                            alt={ data?.img_alt_text }
                            title={ data?.img_title }
                          />
                        </div>
                        <div className="grad">
                          <img src="images/grad.png" alt="grad-img" />
                        </div>
                        <div
                          className="play"
                          onClick={ () => openPopupVideo(data.image_url) }
                        >
                          <img src="images/btn_play.svg" alt="play-img" />
                        </div>
                        <div className="tx">
                          <div>{ data.title }</div>
                          <div>{ data.description }</div>
                        </div>
                      </div>
                    </SwiperSlide>
                  )) }
                </Swiper>
              </div>
              <div id="sec5"></div>
            </div>
          </section>
          {/* <section className="lp2-sec11">
            <div className="lp2-sec11-wrap inline-space-lp2">
              <div className="sec11-steps">
                <h2 className="diff-heading">
                  Get your perfect smile in four simple steps
                </h2>
                <div className="point-container">
                  {points.map((point, index) => (
                    <div className="point" key={index}>
                      <div className="point-count">
                        <span>{index + 1}</span>
                      </div>
                      <div className="point-content">
                        <p className="point-heading">{point.heading}</p>
                        <p className="point-desc">{point.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
                <button
                  onClick={() =>
                    handleModal(
                      "Get Free Aligner Specialist Consult",
                      "Book Now"
                    )
                  }
                  className="diff-callback-btn"
                >
                  Book Free Aligner Consultation
                </button>
              </div>
              <div className="diff-image-container">
                <h2 className="diff-heading diff-heading-mobile">
                  Get your perfect smile in four simple steps
                </h2>
                <img
                  className="diff-image"
                  src="landingimg/perfect-smile.png"
                  alt="img"
                  width={"100%"}
                />
              </div>
            </div>
          </section> */}
          <section id="sec5" className="section sec4">
            <div className="container clearfix">
              <div className="lt title lessmargin">
                <h2
                  dangerouslySetInnerHTML={ {
                    __html: productCategoryData?.sec5_how_head,
                  } }
                />
                <h3
                  dangerouslySetInnerHTML={ {
                    __html: productCategoryData?.sec5_how_subhead,
                  } }
                />

              </div>
              <div className="rt">
                <Swiper
                  pagination={ {
                    clickable: true,
                  } }
                  loop={ false }
                  breakpoints={ {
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
                  } }
                  className="mySwiper"
                >
                  { galleryData
                    .filter(
                      (item) => item.gallery_category_id === howAligners_sec
                    )
                    .map((gallery, index) => (
                      <SwiperSlide key={ index }>
                        <div className="item">
                          <div className="dv">
                            <div className="pc">
                              <img
                                src={ gallery.image_url }
                                alt={ gallery.img_alt_text }
                                title={ gallery.img_title }
                              />
                            </div>
                            <div className="tx">
                              <div className="t1">{ gallery.title }</div>
                              <div className="t2">{ gallery.description }</div>
                            </div>
                          </div>
                        </div>
                      </SwiperSlide>
                    )) }
                </Swiper>
                {/* </div> */ }

                <h2
                  class="highlight-text"
                  dangerouslySetInnerHTML={ {
                    __html: productCategoryData?.sec5_how_subfooter,
                  } }
                />
              </div>
            </div>
          </section>
          <Faq faqCategoryId={ 2 } sectionId="lp2-faq" dynamicFaqs={ dynamicFaqs } />
        </>
      ) }
      ;
      <section className="lp2-sec12">
        <div className="lp2-contact-wrap inline-space-lp2">
          <div className="contact-content">
            <h2>Need help?</h2>
            <p>
              Have questions or need assistance with your dental care? Our
              expert team is here to help you every step of the way.
            </p>
            <button
              onClick={ () =>
                handleModal(formText.form6.title, formText.form6.buttonText)
              }
            >
              { formText.form6.clickText }
            </button>
          </div>
          <div className="contact-img">
            <img
              src="/landingimg/aligner.png"
              alt="img"
              width="100%"
              height="auto"
            />
          </div>
        </div>
      </section>
      { showModal && (
        <div className="modalOverlay sec7" onClick={ handleModal }>
          <div className="modal" onClick={ stopPropagation }>
            <div className="modalContent">
              <span onClick={ handleModal } className="modal-close-btn">
                &#10006;
              </span>
              <form
                id="form4"
                className="lp2-form3"
                onSubmit={ handleFormSubmit }
              >
                { sucessMessage && (
                  <div className="alert alert-success" role="alert">
                    { sucessMessage }
                  </div>
                ) }
                <h3>{ modalHeading }</h3>
                <FormInput name="name" placeholder="Full Name" error={ errors.form4?.name } onChange={ handleInputChange } />
                <FormInput name="phoneNumber" placeholder="Mobile Number" error={ errors.form4?.phoneNumber } onChange={ handleInputChange } />
               
       
        
                { showLocation && (
                  <>
                    <div className="pop-up_dropdown">
                      <select
                        onChange={ (event) => {
                          onStateChange(event);
                        } }
                        name="state"
                      >
                        <option>Select City</option>
                        { stateList.map((item) => {
                          return (
                            <option name={ item.state } value={ item.city }> { item.state }</option>
                          );
                        }) }
                      </select>
                    </div>
                    <div className="pop-up_dropdown">
                      <select
                      name="city"
                      >
                        <option>Select Location</option>
                        { cityList.map((item) => {
                          return (
                            <option name={ item.clinic_name } value={ item.cityId }>
                              { item.clinic_name }
                            </option>
                          );
                        }) }
                      </select>
                    </div>
                  </>
                ) }
                 <OtpInput
          name="otp"
          placeholder="Enter OTP"
          value={enteredOtp}
          onChange={handleInputChange}
          error={errors.form4?.otp}
          disabled={!form4State.timerActive} 
          otpMessage={form4State.otpMessage}
          timer={form4State.timer}
        />
                <FormCheckbox
                  name="isConsent1"
                  text="I hereby consent to receive calls / messages from Whistle and its partners and override DND settings."
                />
               <div className="lp2-submit">
          {/* If OTP flow is not active, show normal submit button */}
          {!form4State.isSubmit ? (
            <button disabled={form4State.isSubmitting}>
            {form4State.isSubmitting?"Please Wait...":formText.cost_form_button_text}
            </button>
          ) : (
            // Otherwise, show OTP action buttons
            <div className="otp-buttons">
              <button
                type="button"
                disabled={form4State.timerActive}
                onClick={handleResendClick}
              >
                Resend OTP
              </button>
              <button
                type="submit"
                disabled={!form4State.timerActive}
                onClick={handleVerifyOtp}
              >
                Verify OTP
              </button>
            </div>
          )}
        </div>
              </form>
            </div>
          </div>
        </div>
      ) }
      <section className="sticky-footer">
        <div className="footer-wrap inline-space-lp2">
          <h5>Ready for your perfect smile?</h5>
          <div className="footer-btns">
            <button
              className="btn1footer"
              onClick={ () => handleModal(formText.form7.title, formText.form7.buttonText) }
            >
              { formText.form7.clickText }
            </button>
            <button
              className="btn2footer"
              onClick={ () =>
                handleModal(formText.form8.title, formText.form8.buttonText, true)
              }
            >
              { formText.form8.clickText }
            </button>
          </div>
        </div>
      </section>
    </>
  );
};

export default LandingPagenewOTP;
