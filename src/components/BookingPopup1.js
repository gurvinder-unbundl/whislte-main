import React, { useEffect, useState, useRef } from 'react';
import axios from "axios";
import { OverlayLoader } from './OverlayLoader';
import { useNavigate} from 'react-router-dom';

import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import { setHours, setMinutes, getDay, startOfDay ,format} from 'date-fns';



function BookingPopup({ isOpen, onClose, selectedClinic,selectedDoctor,is_amu_doctor }) {
    // console.log(is_amu_doctor)
    // const [startDate, setStartDate] = useState(null); 
    const [selectedDateTime, setSelectedDateTime] = useState(null);
    const[loading,setLoading] =useState(false) 
    const navigate = useNavigate();
    const [captcha, setCaptcha] = useState(null);
    const [sucessMessage, setSucessMessage] = useState(null);
    const [errors, setErrors] = useState({});

    const [formData, setFormData] = useState({
        name: '',
        phoneNumber: '',
        captcha: '',
        appointment: '',
        isConsent: false,
    });
    const [agreeChecked, setAgreeChecked] = useState(false); // State for checkbox
    const errorRef = useRef(null); // Create a ref for the input with an error
    useEffect(() => {

        if (isOpen) {
            generateNumericCaptcha();
        }
    }, [isOpen])

    if (!isOpen) return null;

    const closePopup = () => {
        onClose()
        setErrors({});
        document.body.classList.remove('modal-open');
    };

    function generateNumericCaptcha() {
        const charset = "0123456789";
        const captchaLength = 6; // Change this for desired length
        let generatedCaptcha = "";

        for (let i = 0; i < captchaLength; i++) {
            const randomIndex = Math.floor(Math.random() * charset.length);
            generatedCaptcha += charset[randomIndex];
        }
        setCaptcha(generatedCaptcha);
    };
    const handleCheckboxChange = (event) => {
        setAgreeChecked(event.target.checked);
    };
    // const handleInputChange = (event) => {
    //     const { name, value } = event.target;
    //     setFormData({ ...formData, [name]: value });
    // };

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

        setFormData({ ...formData, [name]: name === "isConsent" ? checked :value });
 
        setErrors((prevErrors) => ({
          ...prevErrors,
          [name]: "", // Clear error message for the current field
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
            }
             else {
              setErrors((prevErrors) => ({
                ...prevErrors,
                [name]: "Phone number is required",
              }));
            }
          }else if (name === "captcha") {
          if (!value.trim()) {
            // If the input value is empty
            setErrors((prevErrors) => ({
              ...prevErrors,
              [name]: "Captcha is required", // Set error message to "Captcha is required"
            }));
          } else if (value.trim() !== captcha) {
            // If the input value does not match the generated captcha
            setErrors((prevErrors) => ({
              ...prevErrors,
              [name]: "Captcha does not match", // Set error message to "Captcha does not match"
            }));
          } else {
            // If the input value matches the generated captcha
            setErrors((prevErrors) => ({
              ...prevErrors,
              [name]: "", // Clear error message
            }));
          }
        } else if (name === "isConsent") {
          // Validate checkbox
          if (!checked) {
            setErrors((prevErrors) => ({
              ...prevErrors,
              [name]: "You must agree to the terms", // Set error message to "You must agree to the terms"
            }));
          } else {
            setErrors((prevErrors) => ({
              ...prevErrors,
              [name]: "", // Clear error message
            }));
          }
        }else if (name === "appointment") { // Clear the "Appointment is required" error when a date is selected
            setErrors((prevErrors) => ({
                ...prevErrors,
                [name]: "",
            }));
        }
      };
    const validateForm = () => {
        const newErrors = {};
        if (!formData.name.trim()) {
            newErrors.name = 'Name is required';
        }
        if(!formData.appointment || !formData.appointment.trim()){
            newErrors.appointment = "Appointment is required";
        }

        if (!formData.phoneNumber.trim()) {
            newErrors.phoneNumber = 'Phone number is required';
        } else if (!/^\d{10}$/.test(formData.phoneNumber)) {
            newErrors.phoneNumber = 'Phone number must be 10 digits';
        }else if (!/^[6-9][0-9]{9}$/.test(formData.phoneNumber)) {
            newErrors.phoneNumber = 'Invalid phone number'; 
        }  

        if (!formData.captcha.trim()) {
            newErrors.captcha = 'Captcha is required';
        } else if (formData.captcha !== captcha) {
            newErrors.captcha = 'Captcha not match';
        }
        if (!formData.isConsent) {
            newErrors.isConsent = 'You must agree to the terms';
        }
        return newErrors;
    };

    const handleBookingForm = async (event) => {
        try {
            event.preventDefault();
            // console.log('formData', formData);

            // console.log('agreeChecked',agreeChecked);return false;

            const newErrors = validateForm();
            if (Object.keys(newErrors).length > 0) {
                setErrors(newErrors);
                if (errorRef.current) {
                    errorRef.current.scrollIntoView({ behavior: 'smooth', block: 'center' });
                }
                return;
            }else {
                setLoading(true)
                setErrors(newErrors)
            }
            // console.log("formData", formData);
            const bookingResult = await axios({
                method: "post",
                // url: `${process.env.REACT_APP_API_URL}addBooking`,
                url: `${process.env.REACT_APP_API_URL}addProductBooking`,
                headers: {
                    "Content-Type": "application/json",
                },
                data: {
                    name: formData.name,
                    mobile: formData.phoneNumber,
                    lead_preferred_appointment_datetime: formData.appointment,
                    clinic_id: selectedClinic.clinic_id,
                    doctor_id:selectedDoctor,
                    is_amu_doctor: is_amu_doctor,
                    dnd_override_status: agreeChecked
                },
            });

            if (bookingResult.status === 201) {
                setSucessMessage('Booking Data has been successfully added')
                setTimeout(() => {
                    navigate('/thank-you') 
                    setSucessMessage(null);
                    closePopup();
                }, 1000);

                setFormData({
                    name: '',
                    phoneNumber: '',
                    captcha: '',
                });
                setCaptcha('');
                setLoading(false)
            } else {
                console.error('Failed to submit form: ', bookingResult.status);
                setSucessMessage('Booking Data has been successfully added');
                setTimeout(() => {
                    navigate('/thank-you') 
                    setSucessMessage(null); 
                }, 1000);
                setLoading(false);
            }
        } catch (error) {
            console.error('Error submitting form: ', error);
            setSucessMessage('Booking Data has been successfully added')
                setTimeout(() => {
                    navigate('/thank-you') 
                    setSucessMessage(null); 
                }, 1000);
            setLoading(false);
        }
    };
    

    const today = startOfDay(new Date());

  // Function to filter dates
  const isWeekday = (date) => {
    const day = getDay(date);
    // Monday is off
    return day !== 1; // 0 for Sunday, 1 for Monday, 2 for Tuesday, and so on...
  };

  // Function to filter times
  const filterDateTime = (dateTime) => {
    const currentDate = new Date();
    const selectedDateTime = new Date(dateTime);

    // Check if selected date is a weekday and selected time is within working hours
    if (isWeekday(selectedDateTime)) {
      const selectedHour = selectedDateTime.getHours();
      const selectedMinute = selectedDateTime.getMinutes();

      // Monday is off, so no need to check further
      if (selectedHour < 10 || (selectedHour === 20 && selectedMinute > 0) || selectedHour > 20) {
        return false;
      }

      // Check if the selected time is in 30-minute intervals
      if (selectedMinute % 30 !== 0) {
        return false;
      }

      // Check if the selected time is in the future
      return currentDate.getTime() < selectedDateTime.getTime();
    }
    return false; // For non-weekdays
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

    // Only set the time to 10:00 AM if no time is already selected
    if (!selectedDateTime || !selectedDateTime.getHours()) {
      setSelectedDateTime(setHours(setMinutes(date, 0), 10));
    } else {
      setSelectedDateTime(date);
    }
    
  };


    return (
      <div className="popup_call loc">
        <div className="ct">
          <div className="cl" onClick={closePopup}>
            <img src="/images/frm_close.svg" />
          </div>
          <div className="lt"></div>
          <div
            className={`rt position-relative ${
              loading ? "overflow-hidden" : ""
            }`}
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
              {errors.name && <div className="error">{errors.name}</div>}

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
                <select>
                  <option>{selectedClinic.location}</option>
                </select>
              </div>

              <div className="bxz">
                {/* <div className="ic">
                  <img src="/images/frm_name.svg" />
                </div> */}
                <div className="inpz">
                 
                <DatePicker
                    selected={selectedDateTime}
                    onChange={handleDateChange}
                    showTimeSelect
                    filterTime={filterDateTime}
                    filterDate={isWeekday}
                    minDate={today} // Set minimum selectable date to today
                    placeholderText="select appointment datetime *"
                    dateFormat="MMMM d, yyyy h:mm aa"
                    name='appointment'
                    value={formData.appointment}
                />
                </div>
                {/* <input className="inp" type="text" placeholder="enter your name *" name="name" value={formData.name} onChange={handleInputChange} ref={errors.name ? errorRef : null} /> */}
              </div>

              {errors.appointment && <div className="error">{errors.appointment}</div>}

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
                    {/* <input type="checkbox" onChange={handleCheckboxChange} /> */}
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