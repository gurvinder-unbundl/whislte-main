import React, { useEffect, useState, useRef } from "react";
import axios from "axios";
import { OverlayLoader } from "./OverlayLoader.js";
import { useNavigate } from "react-router-dom";

import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { setHours, setMinutes, getDay, startOfDay, format } from "date-fns";

function BookingPopup({
  isOpen,
  onClose,
  selectedClinic,
  selectedDoctor,
  is_mdu_doctor,
  isFormType,
}) {
  const [selectedDateTime, setSelectedDateTime] = useState(null);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const [sucessMessage, setSucessMessage] = useState(null);
  const [errors, setErrors] = useState({});

  const [formData, setFormData] = useState({
    name: "",
    phoneNumber: "",
    otp: "",
    appointment: "",
    isConsent: false,
  });
  const [agreeChecked, setAgreeChecked] = useState(false);
  const errorRef = useRef(null);

  const [isSubmit, setIsSubmit] = useState(false);
  const [otpMessage, setOtpMessage] = useState(null);
  const [timer, setTimer] = useState(120);
  const [timerActive, setTimerActive] = useState(true);
  const [enteredOtp, setEnteredOtp] = useState("");
  const [otp, setOtp] = useState("");
  const [verified, setVerified] = useState(false);

  useEffect(() => {
    let intervalId;
    if (isOpen) {
      intervalId = setInterval(() => {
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
 
    }
    return () => clearInterval(intervalId); 
  }, [isOpen, timerActive, isSubmit]);

  if (!isOpen) return null;

  const closePopup = () => {
    onClose();
    setErrors({});
    document.body.classList.remove("modal-open");
    clearAppointmentDateTime();
  };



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
        setAgreeChecked(true)
        setErrors((prevErrors) => ({
          ...prevErrors,
          [name]: "",
        }));
      }
    } else if (name === "appointment") {
      setErrors((prevErrors) => ({
        ...prevErrors,
        [name]: "",
      }));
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
    if (!formData.appointment || !formData.appointment.trim()) {
      newErrors.appointment = "Appointment is required";
    }

    if (!formData.phoneNumber.trim()) {
      newErrors.phoneNumber = "Phone number is required";
    } else if (!/^\d{10}$/.test(formData.phoneNumber)) {
      newErrors.phoneNumber = "Phone number must be 10 digits";
    } else if (!/^[6-9][0-9]{9}$/.test(formData.phoneNumber)) {
      newErrors.phoneNumber = "Invalid phone number";
    }

 
    if (!formData.isConsent) {
      newErrors.isConsent = "You must agree to the terms";
    }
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
        setLoading(true);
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
          setLoading(false)
          setIsSubmit(true);
          setTimer(120);
          setSucessMessage(null);
        }, 1000);
      } else {
        setSucessMessage("OTP  sent request failed");
        setIsSubmit(true);
        setLoading(false)
        setTimeout(() => {
          setSucessMessage(null);
        }, 500);
        console.error("Failed to submit form: ", otpResponse.status);
      }
    } catch (error) {
      setSucessMessage("OTP  sent request failed");
      setIsSubmit(true);
      setLoading(false)

      setTimeout(() => {
        setSucessMessage(null);
      }, 500);
      console.error("Error submitting form: ", error);
    }
  };

  const today = startOfDay(new Date());

  const isWeekday = (date) => {
   
    const day = getDay(date);
    const dayNum = ["Sun","Mon","Tue","Wed","Thu","Fri","Sat"];
    const numOff = dayNum.indexOf(selectedClinic?.closed_days);
   
    return day !== numOff;
  };

  const filterDateTime = (dateTime) => {
    const currentDate = new Date();
    const selectedDateTime = new Date(dateTime);

    if (isWeekday(selectedDateTime)) {
      const selectedHour = selectedDateTime.getHours();
      const selectedMinute = selectedDateTime.getMinutes();

      if (
        selectedHour < 10 ||
        (selectedHour === 20 && selectedMinute > 0) ||
        selectedHour > 20
      ) {
        return false;
      }

      if (selectedMinute % 30 !== 0) {
        return false;
      }

      return currentDate.getTime() < selectedDateTime.getTime();
    }
    return false;
  };

  const handleDateChange = (date) => {
    if (!date) return;

    const formattedDates = date.toISOString();

    const formattedDate = format(formattedDates, "MMMM d, yyyy h:mm aa");

    setFormData((prevData) => ({
      ...prevData,
      appointment: formattedDate,
    }));
    setErrors((prevErrors) => ({
      ...prevErrors,
      appointment: "",
    }));

    if (!selectedDateTime || !selectedDateTime.getHours()) {
      setSelectedDateTime(setHours(setMinutes(date, 0), 10));
    } else {
      setSelectedDateTime(date);
    }

  };



  const clearAppointmentDateTime = () => {
    setFormData({
      name: "",
      phoneNumber: "",
      otp: "",
      appointment: "",
      isConsent: false,
    });
    setIsSubmit(false)
    setSelectedDateTime(null);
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

    if (!enteredOtp.trim()) {
      setErrors((prevErrors) => ({
        ...prevErrors,
        otp: "OTP is required",
      }));
      return;
    } else {
      setLoading(true)

    }
    const enteredOtpNumber = parseInt(enteredOtp);
    const otpNumber = parseInt(otp);

    // Extract parameters from URL
    const urlParams = new URLSearchParams(window.location.search);
    const utmSource = urlParams.get('utm_source');
    const utmMedium = urlParams.get('utm_medium');
    const utmCampaign = urlParams.get('utm_campaign');
    const gclid = urlParams.get('gclid');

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
          clinic_id: selectedClinic.clinic_id,
          doctor_id: selectedDoctor,
          is_mdu_doctor: is_mdu_doctor,
          lead_preferred_appointment_datetime:formData.appointment,
          dnd_override_status: agreeChecked,
          form_type: isFormType,
          utm_source: utmSource,
          utm_medium: utmMedium,
          utm_campaign: utmCampaign,
          gclid: gclid,
        },
      });


      if (bookingResult.status === 201) {
        setSucessMessage("Booking Data has been successfully added");
      
        setTimeout(() => {
          navigate("/thank-you");
          setSucessMessage(null);
          closePopup();
        }, 2000);
        setFormData({
          name: "",
          phoneNumber: "",
          otp: "",
        });
        setLoading(false);
      } else {
        console.error("Failed to submit form: ", bookingResult.status);
        setSucessMessage("Booking Data has been successfully added");
        setTimeout(() => {
          navigate("/thank-you");
          setSucessMessage(null);
          closePopup();
        }, 2000);
        setLoading(false);
      }
   
      // setSucessMessage("OTP Verified")

      setTimer(0);

      setTimeout(() => {
        setTimerActive(false);
        setLoading(false);
        setSucessMessage(null)
        setOtpMessage(null);
        navigate("/thank-you");
      }, 2000);
    } catch{
      // console.error("Failed to submit form: ", bookingResult.status);
      setSucessMessage("Booking Data has been successfully added");
      setTimeout(() => {
        navigate("/thank-you");
        setSucessMessage(null);
        closePopup();
      }, 2000);
      setLoading(false);
  }
}
    else {
      setOtpMessage("OTP Verification Failed");
      // setSucessMessage("OTP Verification Failed");
      setTimeout(() => {
        setLoading(false);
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
    setLoading(true);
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
        setLoading(false);
        setTimeout(()=>{
          setOtpMessage(null)
        },3000)
      } else {
        setOtpMessage("OTP resend request failed")
        console.error("Failed to resend OTP: ", resendResult.status);
        setLoading(false);
        setTimeout(()=>{
          setOtpMessage(null)
        },1500)
      }
    } catch (error) {
      setOtpMessage("OTP resend request failed")
      console.error("Error resending OTP: ", error);
      setLoading(false);
      setTimeout(()=>{
        setOtpMessage(null)
      },1500)
    }
  };

  return (
    <div className="popup_call loc">
      <div className="ct">
        <div className="cl" onClick={closePopup}>
          <img src="/images/frm_close.svg" alt="close-img"/>
        </div>
        <div className="lt"></div>
        <div
          className={`rt position-relative ${loading ? "overflow-hidden" : ""}`}
        >
          {loading && <OverlayLoader />}
          <form onSubmit={handleBookingForm}>
            {sucessMessage && (
              <div className="alert alert-success" role="alert">
                {sucessMessage}
              </div>
            )}
            <div className="t1">
              <span>Book a Free 3D Teeth Scan</span> at Whistle Partner Clinic
            </div>
            <div className="t2">
              Your smile transformation begins with a complimentary consult &
              scan
            </div>

            <div className="bx">
              <div className="ic">
                <img src="/images/frm_name.svg" alt="name-img"/>
              </div>
              <input
                className="inp"
                type="text"
                placeholder="enter your name *"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                maxLength={50}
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
                value={formData.phoneNumber}
                onChange={handleInputChange}
                maxLength={15}
              />
            </div>
            {errors.phoneNumber && (
              <div className="error">{errors.phoneNumber}</div>
            )}

            <div className="bx">
              <div className="ic">
                <img src="/images/frm_city.svg" alt="city-img" />
              </div>
              <select>
                <option>{selectedClinic.location}</option>
              </select>
            </div>

            <div className="bxz">
       
              <div className="inpz">
                <DatePicker
                  selected={selectedDateTime}
                  onChange={handleDateChange}
                  showTimeSelect
                  filterTime={filterDateTime}
                  filterDate={isWeekday}
                  minDate={today}
                  maxDate={selectedClinic.closed_days ? new Date(Date.now() + 7 * 24 * 60 * 60 * 1000) : new Date(Date.now() + 6 * 24 * 60 * 60 * 1000)}
                  placeholderText="select appointment datetime *"
                  dateFormat="MMMM d, yyyy h:mm aa"
                  name="appointment"
                  value={formData.appointment}
                  autoComplete="off"
                />
              </div>
            </div>
            {errors.appointment && (
              <div className="error">{errors.appointment}</div>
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
                    I hereby consent to receive calls / messages from Whistle
                    and its partners and override DND settings.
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
                {errors.otp && <div className="error">{errors.otp}</div>}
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
                      className={`r1 ${!timerActive ? "disabled-button" : ""}`}
                      onClick={handleResendClick}
                    >
                      Resend
                    </button>
                  ) : (
                    <button
                      className={`r1 ${timerActive ? "disabled-button" : ""}`}
                      onClick={handleResendClick}
                    >
                      Resend
                    </button>
                  )}

                  <button
                    className={`r1 ${!timerActive ? "disabled-button" : ""}`}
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
                    I hereby consent to receive calls / messages from Whistle
                    and its partners and override DND settings.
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
  );
}
export default BookingPopup;
