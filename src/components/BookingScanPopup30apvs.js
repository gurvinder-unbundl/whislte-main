import React, { useEffect, useState, useRef } from 'react';
import axios from "axios";
import Loading from './Loading';
import { OverlayLoader } from './OverlayLoader';
import { useNavigate
 } from 'react-router-dom';
function BookingScanPopup({ isOpen, onClose, selectedProduct }) {
    const navigate = useNavigate();
    const[loading,setLoading] =useState(false) 
    const [captcha, setCaptcha] = useState(null);
    const [sucessMessage, setSucessMessage] = useState(null);
    const [errors, setErrors] = useState({});
    const [cityList, setCityList] = useState([]);
    const [formData, setFormData] = useState({
        name: '',
        phoneNumber: '',
        city: '',
        captcha: '',
        isConsent: false,
    });
    const [agreeChecked, setAgreeChecked] = useState(false); // State for checkbox

    const errorRef = useRef(null); // Create a ref for the input with an error
  
    useEffect(() => {

        if (isOpen) {
        // document.body.classList.remove('scroll');

        document.body.classList.add('modal-open');

            getcityList();
            generateNumericCaptcha();
        }
    }, [isOpen])

    if (!isOpen) return null;

    const getcityList = async () => {
        try {
            const result = await axios.get(`${process.env.REACT_APP_API_URL}location`);
            const data = result.data.data;
            setCityList(data);

        } catch (error) {
        } finally {

        }

    }

    const closePopup = () => {
        onClose()
        setErrors({})
        // document.body.classList.remove('scroll');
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

        setFormData({ ...formData, [name]: name === "isConsent" ? checked :value });

        

        setErrors((prevErrors) => ({
          ...prevErrors,
          [name]: "", // Clear error message for the current field
        }));
     
        // Validate input fields dynamically
        // if (name === "phoneNumber") {
        //     // Check if the input value contains only numeric characters
        //    if (!/^\d*$/.test(value)) {
        //         setErrors((prevErrors) => ({
        //             ...prevErrors,
        //             [name]: "Phone number must be Number", 
        //         }));
        //     } else if (value.trim().length === 0) {
        //         // If input value is empty
        //         setErrors((prevErrors) => ({
        //             ...prevErrors,
        //             [name]: "Phone number is required", 
        //         }));
        //     } else if (value.trim().length !== 10) {
              
        //         setErrors((prevErrors) => ({
        //             ...prevErrors,
        //             [name]: "Phone number must be 10 digits", 
        //         }));
        //     } else if (/^[0-5]/.test(value.trim())) {
               
        //         setErrors((prevErrors) => ({
        //             ...prevErrors,
        //             [name]: "Invalid phone number", 
        //         }));
        //     }else {
                
        //         setErrors((prevErrors) => ({
        //             ...prevErrors,
        //             [name]: "", 
        //         }));
        //     }
        // }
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
        }
      };
    const validateForm = () => {
        const newErrors = {};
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
        
     

        if (!formData.city || !formData.city.trim()) {
            newErrors.city = 'City is required';
        }

        if (!formData.captcha.trim()) {
            newErrors.captcha = 'Captcha is required';
        } else if (formData.captcha !== captcha) {
            newErrors.captcha = 'Captcha not match';
        }
        if (!formData.isConsent) {
            newErrors.isConsent = 'You must agree to the terms';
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
            } else {
                setLoading(true)
                setErrors(newErrors)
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
                    city: formData.city,
                    product_id: selectedProduct,
                    dnd_override_status: agreeChecked
                },
            });

            if (bookingResult.status === 201) {
                setSucessMessage('Booking Data has been successfully added')
                // window.location.href = '/thank-you'; 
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
                setSucessMessage('Booking Data has been successfully added')
                setTimeout(() => {
                    navigate('/thank-you') 
                    setSucessMessage(null); 
                }, 1000);
                setLoading(false)
            }
        } catch (error) {
            console.error('Error submitting form: ', error);
            setSucessMessage('Booking Data has been successfully added');
                setTimeout(() => {
                    navigate('/thank-you') 
                    setSucessMessage(null); 
                }, 1000);
            setLoading(false);
        }
    };

    return (
        <div className="popup_call">
            <div className="ct">
                <div className="cl"><img onClick={closePopup} src="/images/frm_close.svg" alt='img' /></div>
                <div className="lts"></div>
                <div className={`rt position-relative ${loading ? "overflow-hidden": ""}`}>
                    {loading && <OverlayLoader/>}
                    <form onSubmit={handleBookingForm}>
                        {sucessMessage &&
                            <div className="alert alert-success" role="alert">
                                {sucessMessage}
                            </div>
                        }

                        <div className="t1"><span>Start your smile</span> transformation</div>
                        <div className="t2"><span>Book a Free</span> 3D Scan & Ortho Consult at <span>Home or a Clove Clinic</span></div>
                        <div className="bx">
                            <div className="ic"><img src="/images/frm_name.svg" alt='img'/></div>
                            <input className="inp" type="text" placeholder="enter your name *" name="name" value={formData.name} onChange={handleInputChange} ref={errors.name ? errorRef : null} />
                        </div>
                        {errors.name  && <div className="error">{errors.name}</div> }

                        <div className="bx ph">
                            <div className="ic"><img src="/images/frm_phone.svg" alt='img'/></div>
                            <div className="cc">+91</div>
                            <input className="inp" type="text" placeholder="enter mobile number *" name="phoneNumber" value={formData.phoneNumber} onChange={handleInputChange}  />

                        </div>
                        {errors.phoneNumber &&  <div className="error">{errors.phoneNumber}</div>}

                        <div className="bx">
                            <div className="ic"><img src="/images/frm_city.svg" alt='img'/></div>
                            <select name="city" value={formData.city} onChange={handleInputChange} >
                                <option value="">Choose City</option>
                                {cityList.map((city, index) => {
                                    return <option key={index} value={city.city}>{city.city}</option>

                                })}

                            </select>

                        </div>
                        {errors.city && <div className="error">{errors.city}</div>}

                        <div className="captcha">
                            <div className="bx">
                                <input className="inp" type="text" placeholder="Captcha" name="captcha" value={formData.captcha} onChange={handleInputChange} maxLength={6}  />
                            </div>


                            <img className="pc refreshCapatcha" onClick={generateNumericCaptcha} src="/images/frm_refresh.svg" alt='img'/>
                            <div className="lbl">{captcha}</div>
                        </div>
                        {errors.captcha && <div className="error">{errors.captcha}</div>}
                        <div className="agree">
                            <div className="l">
                                <label className="frm_cnt">
                                    <input type="checkbox" name="isConsent" checked={formData.isConsent} onClick={handleInputChange} />
                                    <span className="checkmark"></span>
                                </label>
                            </div>
                            <div className="r">I hereby consent to receive calls / messages from Whistle and its partners and override DND settings.</div>
                        </div>
                        {errors.isConsent && <div className="error">{errors.isConsent}</div>}
                        <button type="submit">Submit</button>
                    </form>
                </div>
            </div>
        </div>
        
    );
}
export default BookingScanPopup;