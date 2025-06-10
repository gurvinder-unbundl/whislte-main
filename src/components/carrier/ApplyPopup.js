import React, { useEffect, useState, useRef } from 'react';
import axios from "axios";
import { OverlayLoader } from '../OverlayLoader.js';
import {Link} from 'react-router-dom';

function DetailsPopup({ isOpen, onClose, jobData }) {
    const [captcha, setCaptcha] = useState(null);
    const [sucessMessage, setSucessMessage] = useState(null);
    const [errors, setErrors] = useState({});
    const [fileError, setFileError] = useState(null);
    const[loading,setLoading] =useState(false) 
    const [yearData, setYearData] = useState([]);
    const [selectedFile, setSelectedFile] = useState(null);
    const [formData, setFormData] = useState({
        name: '',
        mobile: '',
        email: '',
        location_id: '',
        highest_qualification: '',
        year_qualification: '',
        select_specility : '',
        captcha: '',
        isConsent: false,
    });
    const [agreeChecked, setAgreeChecked] = useState(false); 

    const errorRef = useRef(null); 
    const [getCareerSpecialty,setgetCareerSpecialty] = useState([]);
   
    useEffect(() => {

        if (isOpen) {
            document.body.classList.add('modal-open');
            generateNumericCaptcha();
            generateYearsArray();
        }
    }, [isOpen])

    useEffect(() => {
        if (!isOpen) {
            setSelectedFile(null); 
        }
    }, [isOpen]);

    useEffect(() => {
        const fetchData = async () => {
          try {
            const response = await axios.get(`${process.env.REACT_APP_API_URL}getCareerSpecialty`);
            setgetCareerSpecialty(response.data.data);
          } catch (error) {
            console.error('Error fetching data:', error);
          }
        };
        fetchData();
      }, []);

    if (!isOpen) return null;

    const closePopup = () => {
        onClose()
        setErrors({});
        clearForm();
        // document.body.classList.remove('modal-open');
    };

    const clearForm = () => {
        setFormData({
            name: '',
            mobile: '',
            email: '',
            location_id: '',
            highest_qualification: '',
            year_qualification: '',
            select_specility : '',
            captcha: '',
            isConsent: false,
        });
      };

    function generateYearsArray() {
        const currentYear = new Date().getFullYear();
        const startYear = 2010;
        const yearsArray = [];
        for (let year = startYear; year <= currentYear; year++) {
            yearsArray.push(year);
        }
        setYearData(yearsArray);
    }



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

    const handleCheckboxChange = (event) => {
        setAgreeChecked(event.target.checked);
    };

    const handleInputChange = (event) => {
        let { name, value,checked } = event.target;

        if (name === "mobile") {
            value = value.replace(/[^0-9]/g,"")
          }

        if (name === "name" && !/^[a-zA-Z\s]*$/.test(value)) {
            setErrors((prevErrors) => ({
              ...prevErrors,
              [name]: "Name is required",
            }));
            return; 
          }
        setFormData({ ...formData,[name]: name === "isConsent" ? checked :value });
   

        setErrors((prevErrors) => ({
            ...prevErrors,
            [name]: "",
          }))

        if (name === "mobile") {
         
            if (value.length > 0) {
              if (!/^\d{10}$/.test(value)) {
                setErrors((prevErrors) => ({
                  ...prevErrors,
                  [name]: "Phone number must be 10 digits ", 
                }));
              } else if (!/^[6-9][0-9]{9}$/.test(value)) {
                setErrors((prevErrors) => ({
                  ...prevErrors,
                  [name]: "Invalid phone numbers", 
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
          }else {
            setErrors((prevErrors) => ({
              ...prevErrors,
              [name]: "", 
            }));
          }
        }
   
   
   
    };

    const handleFileChange = (event) => {
        setFileError(null);
        const fileName = event.target.files[0]?.name;
        const extension = fileName.split('.')[1];
        if (extension !== 'pdf' && extension !== 'doc' && extension !== 'docx') {
            setFileError('Invalid file formate');
            setSelectedFile(null);
            return;
        }
        setSelectedFile(event.target.files[0]);
    };

    const validateForm = () => {
        const newErrors = {};
        if (!formData.name.trim()) {
            newErrors.name = 'Name is required';
        }
        

        if (!formData.mobile.trim()) {
            newErrors.mobile = 'Phone number is required';
        } else if (!/^\d{10}$/.test(formData.mobile)) {
            newErrors.mobile = 'Phone number must be 10 digits';
        }else if (!/^[6-9][0-9]{9}$/.test(formData.mobile)) {
            newErrors.mobile = 'Invalid phone number'; 
        }  

        if (!formData.location_id || !formData.location_id.trim()) {
            newErrors.location_id = 'Location is required';
        }

        if (!formData.highest_qualification || !formData.highest_qualification.trim()) {
            newErrors.highest_qualification = 'Highest qualification is required';
        }
        if (!formData.select_specility || !formData.select_specility.trim()) {
            newErrors.select_specility = 'Specility is required';
        }
        if (!formData.year_qualification || !formData.year_qualification.trim()) {
            newErrors.year_qualification = 'Year of highest qaulification  is required';
        }
        if (selectedFile === null) {
            // newErrors.cv = 'CV is required';
            setFileError('CV is required');
        }

        if (!formData.captcha.trim()) {
            newErrors.captcha = 'Captcha is required';
        } else if (formData.captcha !== captcha) {
            newErrors.captcha = 'Captcha not match';
        }
        if (!formData.isConsent) {
            newErrors.isConsent = 'You must agree to the terms';
        }
        if (!formData.email.trim()) {
            newErrors.email = 'Email is required';
        } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
            newErrors.email = 'Invalid email address';
        }

        return newErrors;
    };

    const handleBookingForm = async (event) => {
        try {
            event.preventDefault();
            const formInputData = new FormData();
            formInputData.append('name', formData.name);
            formInputData.append('mobile', formData.mobile);
            formInputData.append('email', formData.email);
            formInputData.append('location_id', formData.location_id);
            formInputData.append('highest_qualification', formData.highest_qualification);
            formInputData.append('year_qualification', formData.year_qualification);
            formInputData.append('specialty',formData.select_specility);
          
            formInputData.append('dnd_override_status', agreeChecked ? 1 : 0);
    
            formInputData.append('image', selectedFile);
    
            if (jobData && jobData.job_identification) {
                formInputData.append('job_identification_id', parseInt(jobData.job_identification));
            }

            const newErrors = validateForm();
           

            if (Object.keys(newErrors).length > 0) {
                setErrors(newErrors);
                if (errorRef.current) {
                    errorRef.current.scrollIntoView({ behavior: 'smooth', block: 'center' });
                }
                return;
            }else{
                setLoading(true);
            }
            const bookingResult = await axios.post(`${process.env.REACT_APP_API_URL}applyJobApplication`, formInputData, {
                headers: {
                    "Content-Type": 'multipart/form-data',
                },
            });

            if (bookingResult.status === 201) {
                setSucessMessage('We have received your application. We will connect with you shortly.');
                setTimeout(() => {
                    setSucessMessage(null);
                    closePopup();
                }, 1000);

                setFormData({
                    name: '',
                    mobile: '',
                    email: '',
                    captcha: '',
                });
                setCaptcha('');
                setLoading(false)
    
            } else {
                setLoading(false)
                console.error('Failed to submit form: ', bookingResult.status);
            }
        } catch (error) {
            setLoading(false)
            console.error('Error submitting form: ', error);
        }
    };

    return (

        <div className="popup_call crapply">
            <div className="ct">
                <div className="cl"><img onClick={closePopup} src="/images/frm_close.svg"  alt='close-img'/></div>
                <div className="lt"></div>
                <div className={`rt position-relative ${loading ? "overflow-hidden": ""}`}>
                {loading && <OverlayLoader/>}
                    <form onSubmit={handleBookingForm}>
                    {sucessMessage &&
                            <div className="alert alert-success" role="alert">
                                {sucessMessage}
                            </div>
                        }
                        <div className="t1">Job Application</div>
                        <div className="t2">You are applying for: <span>{jobData.type} {jobData.job_title}</span></div>

                        <div className="rws">
                            <div className="clm">
                                <div className="bx">
                                    <div className="ic"><img src="images/frm_name.svg" alt='name-img'/></div>
                                    <input className="inp" type="text" placeholder="enter your name *" name="name" value={formData.name} onChange={handleInputChange} />

                                </div>
                                {errors.name && <div className="error">{errors.name}</div>}

                            </div>
                            <div className="clm">
                                <div className="bx">
                                    <div className="ic"><img src="images/frm_email.svg"  alt='email.img'/></div>
                                    <input className="inp" type="text" placeholder="enter your email *" name="email" value={formData.email} onChange={handleInputChange} />
                                </div>
                                {errors.email && <div className="error">{errors.email}</div>}
                            </div>

                        </div>
                        <div className="rws">
                            <div className="clm">
                                <div className="bx ph">
                                    <div className="ic"><img src="images/frm_phone.svg" alt='phone-img' /></div>
                                    <div className="cc">+91</div>
                                    <input className="inp" type="text" placeholder="enter mobile number *" name="mobile" value={formData.mobile} onChange={handleInputChange} />
                                </div>
                                {errors.mobile && <div className="error">{errors.mobile}</div>}

                            </div>
                            <div className="clm">
                                <div className="bx">
                                    <div className="ic"><img src="images/frm_city.svg"  alt='city-img'/></div>
                                    <select name="location_id" value={formData.location_id} onChange={handleInputChange} >
                                        <option value="">Select Preferred Location *</option>
                                        {jobData.locations.map((location, index) => {
                                            return (
                                                <option key={index} value={location.id}>{location.city}</option>
                                            )
                                        })}
                                    </select>
                                </div>
                                {errors.location_id && <div className="error">{errors.location_id}</div>}

                            </div>
                        </div>
                        <div className="rws">
                            <div className="clm">
                                <div className="bx">
                                    <div className="ic"><img src="images/frm_qu.svg"  alt='qu-img'/></div>
                                    <input className="inp" type="text" placeholder="Highest qualification *" name="highest_qualification" value={formData.highest_qualification} onChange={handleInputChange} />
                                </div>
                                {errors.highest_qualification && <div className="error">{errors.highest_qualification}</div>}

                            </div>
                            <div className="clm">
                                <div className="bx">
                                    <div className="ic"><img src="images/frm_sp.svg" alt='sp-img'/></div>
                                    <select name="select_specility" value={formData.select_specility}onChange={handleInputChange} >
                                        <option>Select Specility *</option>
                                        {getCareerSpecialty.map((specialty, index) => {
                                            return (
                                                <option key={index} value={specialty?.id}>{specialty?.skill}</option>
                                            )
                                        })}
                                    </select>
                                 
                                </div>
                                {errors.select_specility && <div className="error">{errors.select_specility}</div>}
                            </div>
                        </div>
                        <div className="rws">
                            <div className="clm">
                                <div className="bx">
                                    <div className="ic"><img src="images/frm_cal.svg" alt='cal-img'/></div>
                                    <select name="year_qualification" value={formData.year_qualification} onChange={handleInputChange}>
                                        <option value="">Year of highest qualification *</option>
                                        {yearData.map((year, index) => {
                                            return (
                                                <option key={index} value={year}>{year}</option>
                                            )
                                        })}
                                    </select>
                                </div>
                                {errors.year_qualification && <div className="error">{errors.year_qualification}</div>}

                            </div>
                            <div className="clm">
                                <div className="bx inputfile">
                                    <label for="inputTag">
                                        <div className="lk">
                                            <div className="lbl">Upload CV *</div>
                                            <div className="btn_1">Browse</div>
                                        </div>
                                        <input id="inputTag" type="file" onChange={handleFileChange} />
                                        <div id="name_ct" >
                                            <span id="imageName"></span>
                                        </div>
                                    </label>
                                </div>
                                {selectedFile && <Link>
                                    <div className='upload_cv' onClick={() => window.open(URL.createObjectURL(selectedFile), '_blank')}>{selectedFile ? selectedFile.name : ''}</div>
                                </Link>}
                                {fileError && <div className="error">{fileError}</div>}
                            </div>
                        </div>
                        <div className="captcha">
                            <div className="bx">
                                <input className="inp" type="text" placeholder="Captcha" name="captcha" value={formData.captcha} onChange={handleInputChange} maxLength={6} />
                            </div>

                            <img className="pc refreshCapatcha" onClick={generateNumericCaptcha} src="/images/frm_refresh.svg"  alt='capatcha-img'/>
                            <div className="lbl">{captcha}</div>
                        </div>
                        {errors.captcha && <div className="error">{errors.captcha}</div>}
                        <div className="agree">
                            <div className="l">
                                <label className="frm_cnt">
                                    <input type="checkbox"  name="isConsent" checked={formData.isConsent} onChange={handleInputChange} />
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
export default DetailsPopup;