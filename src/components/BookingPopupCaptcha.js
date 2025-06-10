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
}) {
  const [selectedDateTime, setSelectedDateTime] = useState(null);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const [captcha, setCaptcha] = useState(null);
  const [sucessMessage, setSucessMessage] = useState(null);
  const [errors, setErrors] = useState({});

  const [formData, setFormData] = useState({
    name: "",
    phoneNumber: "",
    captcha: "",
    appointment: "",
    isConsent: false,
  });
  const [agreeChecked, setAgreeChecked] = useState(false);
  const errorRef = useRef(null);
  useEffect(() => {
    if (isOpen) {
      generateNumericCaptcha();
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const closePopup = () => {
    onClose();
    setErrors({});
    document.body.classList.remove("modal-open");
    clearAppointmentDateTime();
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
  }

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

    setFormData({
      ...formData,
      [name]: name === "isConsent" ? checked : value,
    });

    setErrors((prevErrors) => ({
      ...prevErrors,
      [name]: "",
    }));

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
    } else if (name === "isConsent") {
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
    } else if (name === "appointment") {
      setErrors((prevErrors) => ({
        ...prevErrors,
        [name]: "",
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

    if (!formData.captcha.trim()) {
      newErrors.captcha = "Captcha is required";
    } else if (formData.captcha !== captcha) {
      newErrors.captcha = "Captcha not match";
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
  
      const bookingResult = await axios({
        method: "post",
        url: `${process.env.REACT_APP_API_URL}addProductBooking`,
        headers: {
          "Content-Type": "application/json",
        },
        data: {
          name: formData.name,
          mobile: formData.phoneNumber,
          lead_preferred_appointment_datetime: formData.appointment,
          clinic_id: selectedClinic.clinic_id,
          doctor_id: selectedDoctor,
          is_mdu_doctor: is_mdu_doctor,
          dnd_override_status: agreeChecked,
          form_type:"appointment",
        },
      });

      if (bookingResult.status === 201) {
        setSucessMessage("Booking Data has been successfully added");
        setTimeout(() => {
          navigate("/thank-you");
          setSucessMessage(null);
          closePopup();
        }, 1000);

        setFormData({
          name: "",
          phoneNumber: "",
          captcha: "",
        });
        setCaptcha("");
        setLoading(false);
      } else {
        console.error("Failed to submit form: ", bookingResult.status);
        setSucessMessage("Booking Data has been successfully added");
        setTimeout(() => {
          navigate("/thank-you");
          setSucessMessage(null);
        }, 1000);
        setLoading(false);
      }
    } catch (error) {
      console.error("Error submitting form: ", error);
      setSucessMessage("Booking Data has been successfully added");
      setTimeout(() => {
        navigate("/thank-you");
        setSucessMessage(null);
      }, 1000);
      setLoading(false);
    }
  };

  const today = startOfDay(new Date());

  const isWeekday = (date) => {
    const day = getDay(date);
    return day !== 1;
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
      captcha: "",
      appointment: "",
      isConsent: false,
    });
    setCaptcha(null);
    setSelectedDateTime(null);
  };
  
 
  return (
    <div className="popup_call loc">
      <div className="ct">
        <div className="cl" onClick={closePopup}>
          <img src="/images/frm_close.svg" alt="close-img" />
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
                <img src="/images/frm_phone.svg" alt="phone-img"/>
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
                <img src="/images/frm_city.svg" alt="city-img"/>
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
                  maxDate={new Date(Date.now() + 7 * 24 * 60 * 60 * 1000)}
                  placeholderText="select appointment datetime *"
                  dateFormat="MMMM d, yyyy h:mm aa"
                  name="appointment"
                  value={formData.appointment}
                />
              </div>
            </div>
            {errors.appointment && (
              <div className="error">{errors.appointment}</div>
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
                alt="capatcha-img"
              />
              <div className="lbl">{captcha}</div>
            </div>
            {errors.captcha && <div className="error">{errors.captcha}</div>}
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
                I hereby consent to receive calls / messages from Whistle and
                its partners and override DND settings.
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
  );
}
export default BookingPopup;
