import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useConfig } from "../ConfigContext.js";
import axios from "axios";
import BookingScanPopup from "../BookingScanPopup.js";
import { OverlayLoader } from "../OverlayLoader.js";
import WhistleContent from "../FooterContent.js";
import { useLocation } from "react-router-dom";

const Footer = React.memo(() => {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    otp: "",
  });
  const navigate = useNavigate();
  const [sucessMessage, setSucessMessage] = useState(null);
  const [errors, setErrors] = useState({});
  const [allProductSectionData, setAllProductSectionData] = useState([]);
  const { configData, treatmentTypeData } = useConfig();
  const currentYear = new Date().getFullYear();
  const previousYear = currentYear - 1;
  const [isOpen, setIsOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [loading, setLoading] = useState(false);

  const [isSubmit, setIsSubmit] = useState(false);
  const [otp, setOtp] = useState("");
  const [timer, setTimer] = useState(120);
  const [timerActive, setTimerActive] = useState(true);
  const [otpMessage, setOtpMessage] = useState(null);
  const [enteredOtp, setEnteredOtp] = useState("");
  const [verified, setVerified] = useState(false);
  const location = useLocation();
  const shouldRenderWhistleContent = !(
    location.pathname.startsWith("/career") || location.pathname.startsWith("/location/")
  );
  const handleInputChange = (event) => {
    let { name, value } = event.target;

    if (name === "phone") {
      value = value.replace(/[^0-9]/g, "");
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

    if (name === "otp") {
      setEnteredOtp(value);
    }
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
      } else {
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
      newErrors.name = "Name is required";
    }

    if (!formData.phone.trim()) {
      newErrors.phone = "";
    } else if (!/^\d{10}$/.test(formData.phone)) {
      newErrors.phone = "Phone number must be 10 digits";
    } else if (!/^[6-9][0-9]{9}$/.test(formData.phone)) {
      newErrors.phone = "Invalid phone number";
    }

    if (!formData.email.trim()) {
      newErrors.email = "";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Invalid email address";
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
      } else {
        setLoading(true);
      }
      const otpResponse = await axios({
        method: "post",
        url: `${process.env.REACT_APP_API_URL}sendOtpRequest`,
        headers: {
          "Content-Type": "application/json",
        },
        data: {
          name: formData.name,
          mobile: formData.phone,
        },
      });
      if (otpResponse.status === 201) {
        setSucessMessage("OTP request sent successfully");
        const receivedOtp = otpResponse?.data?.data?.otp;
        setOtp(receivedOtp);
        setTimer(120);
        setLoading(false);
        setTimeout(() => {
          setIsSubmit(true);
          setSucessMessage(null);
        }, 1500);
      } else {
        setSucessMessage("OTP  sent request failed");
        setLoading(false);
        setTimeout(() => {
          setSucessMessage(null);
        }, 500);
        console.error("Failed to submit form: ", otpResponse.status);
      }
    } catch (error) {
      setSucessMessage("OTP  sent request failed");
      setTimeout(() => {
        setSucessMessage(null);
      }, 500);
      console.error("Error submitting form: ", error);
      setLoading(false);
    }
  };

  useEffect(() => {
    if (isLoading) {
      fetchData();
    }
  }, [isLoading]);

  const fetchData = async () => {
    try {
      const allProductSectionResponse = await axios.get(
        `${process.env.REACT_APP_API_URL}getAllProductSection`
      );
      setAllProductSectionData(allProductSectionResponse?.data.data);
    } catch (error) {
      console.error("Error fetching data:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const scrollToSection = (sectionSlug, index) => {
    const sectionId = `sec${index}`;
    const section = document.getElementById(sectionId);
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    } else {
      console.log("Section not found:", sectionId);
    }
  };

  const handleVerifyOtp = async (event) => {
    event.preventDefault();

    if (!formData.phone.trim()) {
      setErrors((prevErrors) => ({
        ...prevErrors,
        phone: "Phone number is required",
      }));
      return;
    }
    if (formData.phone.length > 0) {
      if (!/^\d{10}$/.test(formData.phone)) {
        setErrors((prevErrors) => ({
          ...prevErrors,
          phone: "Phone number must be 10 digits",
        }));
        return;
      } else if (!/^[6-9][0-9]{9}$/.test(formData.phone)) {
        setErrors((prevErrors) => ({
          ...prevErrors,
          phone: "Invalid phone number",
        }));
        return;
      }
    }
    if (!formData.otp.trim()) {
      setErrors((prevErrors) => ({
        ...prevErrors,
        otp: "Otp is required",
      }));
      return;
    } else {
      setLoading(true);
    }
    // Extract parameters from URL
    const urlParams = new URLSearchParams(window.location.search);
    const utmSource = urlParams.get("utm_source");
    const utmMedium = urlParams.get("utm_medium");
    const utmCampaign = urlParams.get("utm_campaign");
    const gclid = urlParams.get("gclid");

    if (enteredOtp === otp) {
      setOtpMessage("OTP Verified");
      try {
        const bookingResult = await axios({
          method: "post",
          url: `${process.env.REACT_APP_API_URL}addProductBooking`,
          headers: {
            "Content-Type": "application/json",
          },
          data: {
            name: formData.name,
            mobile: formData.phone,
            email: formData.email,
            form_type: "contact us",
            utm_source: utmSource,
            utm_medium: utmMedium,
            utm_campaign: utmCampaign,
            gclid: gclid,
          },
        });

        if (bookingResult.status === 201) {
          setSucessMessage("Booking Data has been successfully added");
          setIsSubmit(false);
          setTimer(0);
          setTimeout(() => {
            navigate("/thank-you");
            setOtpMessage(null);
            setSucessMessage(null);
            setIsSubmit(false);
            setVerified(true);
          }, 3000);
          setFormData({
            name: "",
            phone: "",
            email: "",
            otp: "",
          });
          setLoading(false);
        } else {
          console.error("Failed to submit form: ", bookingResult.status);
          setSucessMessage("Booking Data has been successfully added");
          setTimeout(() => {
            navigate("/thank-you");
            setOtpMessage(null);
            setVerified(true);
            setSucessMessage(null);
          }, 1000);
          setLoading(false);
        }

        setTimer(0);

        setTimeout(() => {
          setTimerActive(false);
          setLoading(false);
          setSucessMessage(null);
          setOtpMessage(null);
          navigate("/thank-you");
        }, 1000);
      } catch {
        // console.error("Failed to submit form: ", bookingResult.status);
        setSucessMessage("Booking Data has been successfully added");
        setTimeout(() => {
          navigate("/thank-you");
          setTimer(0);
          setOtpMessage(null);
          setSucessMessage(null);
        }, 1000);
        setLoading(false);
      }
    } else {
      setOtpMessage("OTP Verification Failed");
      setTimeout(() => {
        setLoading(false);
        setOtpMessage(null);
      }, 3000);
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
          setTimerActive(true);
          return prevTimer - 1;
        }
      });
    }, 1000);

    return () => clearInterval(intervalId);
  }, [isSubmit, timerActive]);

  const minutes = Math.floor(timer / 60);
  const seconds = timer % 60;

  const handleResendClick = async (event) => {
    event.preventDefault();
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
          mobile: formData.phone,
        },
      });

      if (resendResult.status === 201) {
        setOtp(resendResult.data?.data?.otp);
        setOtpMessage("OTP resend successfully");
        setTimer(120);
        setLoading(false);
        setTimerActive(true);
        setTimeout(() => {
          setOtpMessage(null);
        }, 3000);
      } else {
        setOtpMessage("OTP resend request failed");
        console.error("Failed to resend OTP: ", resendResult.status);
        setLoading(false);
        setTimeout(() => {
          setOtpMessage(null);
        }, 1500);
      }
    } catch {
      setOtpMessage("OTP resend request failed");
      console.error("Error resending OTP: ", errors);
      setLoading(false);
      setTimeout(() => {
        setOtpMessage(null);
      }, 1500);
    }
  };
  

  return (
    <>
      {shouldRenderWhistleContent &&  <WhistleContent />}
      <footer>
        <div
          className={`tp  position-relative ${
            loading ? "overflow-hidden" : ""
          }`}
        >
          <div className="container clearfix">
            {loading && <OverlayLoader />}

            <form onSubmit={handleBookingForm}>
              {sucessMessage && (
                <div class="alert alert-success" role="alert">
                  {sucessMessage}
                </div>
              )}
              <div className="dv">
                <div className="ttl">Stay Connected</div>
              </div>
              {!isSubmit && (
                <>
                  <div className="dv inp">
                    <input
                      type="text"
                      placeholder="Name"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      maxLength={50}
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
                      maxLength={15}
                      required
                    />
                    {errors.phone && (
                      <div className="footer-error">{errors.phone}</div>
                    )}
                  </div>

                  <div className="dv inp">
                    <input
                      type="text"
                      placeholder="Enter Email Address"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                    />
                    {errors.email && (
                      <div className="footer-error">{errors.email}</div>
                    )}
                  </div>

                  <div className="dv">
                    <button className="button-submit" type="submit">
                      Send OTP
                    </button>
                  </div>
                </>
              )}
              {isSubmit && (
                <>
                  <div className="dv inp">
                    <input
                      type="text"
                      placeholder="Phone No."
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      maxLength={15}
                      required
                    />
                    {errors.phone && (
                      <div className="footer-error">{errors.phone}</div>
                    )}
                  </div>

                  <div className="dv inp">
                    <input
                      type="text"
                      placeholder="Enter OTP *"
                      name="otp"
                      value={formData.otp}
                      onChange={handleInputChange}
                      maxLength={6}
                      required
                    />
                    {otpMessage && (
                      <div
                        className={`otp-message1 ot1 ${
                          otpMessage === "OTP Verification Failed"
                            ? "failed-message1"
                            : ""
                        }`}
                      >
                        {otpMessage}
                      </div>
                    )}
                    {errors.otp && (
                      <div
                        className="footer-error"
                        style={{ marginBottom: "10px" }}
                      >
                        {errors.otp}
                      </div>
                    )}
                    <div className="fd4  timer-text">
                      You can resend OTP after:
                      {minutes < 10 ? "0" : ""}
                      {minutes}:{seconds < 10 ? "0" : ""}
                      {seconds}
                    </div>
                  </div>
                  {verified ? (
                    <div className="dv">
                      <button
                        className="button-submit"
                        onClick={handleResendClick}
                        disabled={true}
                      >
                        Resend
                      </button>
                    </div>
                  ) : (
                    <div className="dv">
                      <button
                        className="button-submit"
                        onClick={handleResendClick}
                        disabled={timerActive}
                      >
                        Resend
                      </button>
                    </div>
                  )}

                  <div className="dv">
                    <button
                      className="button-submit"
                      disabled={!timerActive}
                      onClick={handleVerifyOtp}
                    >
                      Verify OTP
                    </button>
                  </div>
                </>
              )}
            </form>
          </div>
        </div>
        <div className="md">
          <div className="container">
            <div className="lg">
              <img src="/images/logo_white.svg" alt="logo-img" />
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
                <Link to="/treatment" className="ttl">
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
                <Link to="/sitemap">Sitemap</Link>
              </div>
              <div className="dv">
                <div className="ttl">Reach Out to Us</div>
                <Link className="lk1" to={`tel:${configData.company_number}`}>
                  {configData.company_number}
                </Link>
                <Link className="lk2" to={`mailto:${configData.support_email}`}>
                  {configData.support_email}
                </Link>

                <div className="ics">
                  <Link
                    to="https://www.instagram.com/whistle.india.in/"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <img src="/images/ic_insta.svg" alt="insta-img" />
                  </Link>
                  <Link
                    to="https://www.facebook.com/Whistle.india.in/"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <img src="/images/ic_facebook.svg" alt="facebook-img" />
                  </Link>
                  <Link
                    to="https://www.youtube.com/@Whistle_In"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <img src="/images/ic_youtube.png" alt="youtube-img" />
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
          <div class="managed_by">
            Managed By{" "}
            <a
              href="https://unbundl.com/"
              target="_blank"
              rel="noopener noreferrer"
            >
              Unbundl
            </a>
          </div>
        </div>
      </footer>

      <div className="ftr_mobile">
        <Link to="/aligners">
          <div>
            <img src="/images/products-01.svg" alt="products-img" />
          </div>
          <div>Products</div>
        </Link>
        <Link to="/treatment">
          <div>
            <img src="/images/treatment.svg" alt="treatment-img" />
          </div>
          <div>Treatments</div>
        </Link>
        <Link to="/location">
          <div>
            <img src="/images/find a clinic.svg" alt="clinic-img" />
          </div>
          <div>Find a Clinic</div>
        </Link>
        <div className="mobile-book" 
        // onClick={() => setIsOpen(true)}
          >
             <Link to="/book-scan">
          <div>
            <img src="/images/book a scan-01.svg" alt="book-img" />
          </div>

          <div>Book a Scan</div>
          </Link>
        </div>
        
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
