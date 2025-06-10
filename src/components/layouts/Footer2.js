import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useConfig } from '../ConfigContext';
import axios from "axios";
import BookingScanPopup from "../BookingScanPopup";

const Footer = React.memo(() => {
    const [formData, setFormData] = useState({
        name: '',
        phone: '',
        email: '',
    });
    const navigate = useNavigate();
    const [sucessMessage, setSucessMessage] = useState(null);
    const [errors, setErrors] = useState({});
    const [allProductSectionData, setAllProductSectionData] = useState([]);
    const {configData,treatmentTypeData} = useConfig();
    const currentYear = new Date().getFullYear();
    const previousYear = currentYear - 1;
    const [isOpen, setIsOpen] = useState(false);
    const [isLoading, setIsLoading] = useState(true)



    const handleInputChange = (event) => {
        let  { name, value } = event.target;

        if (name === "phone") {
          value = value.replace(/[^0-9]/g,"")
        }

        if (name === "name" && !/^[a-zA-Z\s]*$/.test(value)) {
          setErrors((prevErrors) => ({
            ...prevErrors,
            [name]: "Name is required",
          }));
          return; 
        }

     

        setFormData({ ...formData, [name]: value });

        setErrors((prevErrors) => ({
          ...prevErrors,
          [name]: "", 
        }));

        if (name === "phone") {
         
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
        }

    };

    const validateForm = () => {
        const newErrors = {};
        if (!formData.name.trim()) {
            newErrors.name = 'Name is required';
        }

        if (!formData.phone.trim()) {
            newErrors.phone = 'Phone number is required';
        } else if (!/^\d{10}$/.test(formData.phone)) {
            newErrors.phone = 'Phone number must be 10 digits';
        }else if (!/^[6-9][0-9]{9}$/.test(formData.phone)) {
          newErrors.phone = 'Invalid phone number'; 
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

            const newErrors = validateForm();
            if (Object.keys(newErrors).length > 0) {
                setErrors(newErrors);
               
                return;
            }
            const bookingResult = await axios({
                method: "post",
                url: `${process.env.REACT_APP_API_URL}addProductBooking`,
                headers: {
                    "Content-Type": "application/json",
                },
                data: {
                    name: formData.name,
                    mobile: formData.phone,
                    email: formData.email
                },
            });

            if (bookingResult.status === 201) {
                setSucessMessage('We will contact you shortly')
                setTimeout(() => {
                    navigate('/thank-you') 
                    setSucessMessage(null);
                }, 1000);

                setFormData({
                    name: '',
                    phone: '',
                    email: '',
                });
                // setCaptcha('');
                // setLoading(false)
            } else {
              setSucessMessage('We will contact you shortly');
              setTimeout(() => {
                  navigate('/thank-you') ;
                  setSucessMessage(null); 
              }, 1000);
              // setLoading(false)

                console.error('Failed to submit form: ', bookingResult.status);
            }
        } catch (error) {
          setSucessMessage('We will contact you shortly')
          setTimeout(() => {
              navigate('/thank-you') ;
              setSucessMessage(null); 
          }, 1000);
          // setLoading(false)
            console.error('Error submitting form: ', error);
        }
    };
    
    useEffect(() => {
        if (isLoading) {
            fetchData();
        }
    }, [isLoading]);
    
    const fetchData = async () => {
        try {
            const allProductSectionResponse = await axios.get(`${process.env.REACT_APP_API_URL}getAllProductSection`);
            setAllProductSectionData(allProductSectionResponse?.data.data);
        } catch (error) {
            console.error('Error fetching data:', error);
        } finally {
            setIsLoading(false);
        }
    };

    const scrollToSection = (sectionSlug, index) => {
        const sectionId = `sec${index}`;
        const section = document.getElementById(sectionId);
        if (section) {
            section.scrollIntoView({ behavior: 'smooth' });
        } else {
            console.log('Section not found:', sectionId);
        }
    };
    
    // console.log('line123',treatmentTypeData,allProductSectionData)
    
    return (
      <>
        <footer>
          <div className="tp">
            <div className="container clearfix">
              {sucessMessage && (
                <div class="alert alert-success" role="alert">
                  {sucessMessage}
                </div>
              )}
              <form onSubmit={handleBookingForm}>
                <div className="dv">
                  <div className="ttl">Stay Connected</div>
                </div>
                <div className="dv inp">
                  <input
                    type="text"
                    placeholder="Name"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                  />
                </div>
                <div className="dv inp">
                  <input
                    type="text"
                    placeholder="Phone No."
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    required
                  />
                </div>
                {errors.phone && (
                  <div className="error">{errors.phone}</div>
                )}

                <div className="dv inp">
                  <input
                    type="text"
                    placeholder="Enter Email Address"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                  />
                </div>
                {errors.email && (
                  <div className="error">{errors.email}</div>
                )}
                <div className="dv">
                  <button className="button-submit" type="submit">
                    Submit
                  </button>
                </div>
              </form>
            </div>
          </div>
          <div className="md">
            <div className="container">
              <div className="lg">
                <img src="/images/logo_white.svg" alt="img" />
              </div>
              <div className="grd clearfix">
                <div className="dv">
                  <Link
                    className="ttl"
                    to={`/aligners`}
                    onClick={() => scrollToSection("aligners", 0)}
                  >
                    Aligners
                  </Link>
                  {allProductSectionData
                    ?.filter((data, index) => data.product_category_id === 2)
                    .map((data, index) => (
                      <Link
                        key={index}
                        to={`/aligners#${data.slug}`}
                        onClick={() => scrollToSection(data.slug, index + 1)}
                      >
                        {data.name}
                      </Link>
                    ))}
                </div>
                <div className="dv">
                  <Link
                    className="ttl"
                    to={`/crowns`}
                    onClick={() => scrollToSection("crowns", 0)}
                  >
                    Crowns
                  </Link>
                  {allProductSectionData
                    ?.filter((data, index) => data.product_category_id === 1)
                    .map((data, index) => (
                      <Link
                        key={index}
                        to={`/crowns#${data.slug}`}
                        onClick={() => scrollToSection(data.slug, index + 1)}
                      >
                        {data.name}
                      </Link>
                    ))}
                </div>
                <div className="dv">
                  <Link to="/treatments" className="ttl">
                    Conditions & Treatments
                  </Link>
                  {treatmentTypeData
                    ?.filter((treat, index) => treat?.linking_status === 1)
                    .map((treat, index) => {
                      return (
                        <Link
                          key={index}
                          to={`/treatment/${treat.treatment_slug}`}
                        >
                          {treat.treatment_name}
                        </Link>
                      );
                    })}
                  {/* <Link>Teeth Gap</Link>
                                <Link>Crowded Teeth</Link>
                                <Link>Deep Bite</Link>
                                <Link to="/openBite">Open Bite</Link>
                                <Link>Missing Teeth</Link>
                                <Link>Proclination</Link>
                                <Link>Root Canal Treatment (RCT)</Link> */}
                </div>
                <div className="dv">
                  <Link to="/about-us" className="ttl">
                    About Whistle
                  </Link>

                  <Link to="/about-us">Who We Are</Link>
                  <Link to="/blog">Blogs</Link>
                  <Link to="/careers">Careers</Link>
                  <Link to="/media">Media</Link>
                  {/* <Link to="/testimonials">Testimonial</Link> */}
                  <Link to="/location">Location</Link>
                  <Link to="/faqs">FAQs</Link>
                </div>
                <div className="dv">
                  <div className="ttl">Reach Out to Us</div>
                  <Link className="lk1" to={`tel:${configData.company_number}`}>
                    {configData.company_number}
                  </Link>
                  <Link
                    className="lk2"
                    to={`mailto:${configData.support_email}`}
                  >
                    {configData.support_email}
                  </Link>

                  <div className="ics">
                    <Link to="https://www.instagram.com/whistle.india.in/">
                      <img src="/images/ic_insta.svg" alt="img" />
                    </Link>
                    <Link to="https://www.facebook.com/Whistle.india.in/">
                      <img src="/images/ic_facebook.svg" alt="img" />
                    </Link>
                    <Link to="https://www.youtube.com/@Whistle_In">
                      <img src="/images/ic_youtube.png" alt="img" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="bt">
            <div className="container">
              <div>
                © Copyright {previousYear} - {currentYear}.
              </div>
              <div>
                <Link>All Rights Reserved</Link>
                &nbsp;|&nbsp;
                <Link to={"/privacy-policy"}>Privacy Policy</Link>
                &nbsp;|&nbsp;
                <Link to={"/refund-policy"}>Refund Policy</Link>
                &nbsp;|&nbsp;
                <Link to={"/product-liability-terms"}>
                  Product Liability Terms
                </Link>
                &nbsp;|&nbsp;
                <Link to={"/product-terms-conditions"}>
                  Product Terms & Conditions
                </Link>
              </div>
            </div>
          </div>
        </footer>

        <div className="ftr_mobile">
          <Link to="/Aligners">
            <div>
              <img src="/images/ft_ic1.svg" alt="img" />
            </div>
            <div>Products</div>
          </Link>
          <Link to="/treatments">
            <div>
              <img src="/images/ft_ic2.svg" alt="img" />
            </div>
            <div>Treatments</div>
          </Link>
          <Link to="/location">
            <div>
              <img src="/images/ft_ic3.svg" alt="img" />
            </div>
            <div>Find a Clinic</div>
          </Link>
          <Link onClick={() => setIsOpen(true)}>
            <div>
              <img src="/images/ft_ic4.svg" alt="img" />
            </div>
            <div>Book a Scan</div>
          </Link>
        </div>
        <BookingScanPopup
          isOpen={isOpen}
          onClose={() => setIsOpen(false)}
          selectedProduct={0}
        />
      </>
    );

});

export default Footer;