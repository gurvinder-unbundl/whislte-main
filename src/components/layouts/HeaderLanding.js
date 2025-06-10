import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { useConfig } from "../ConfigContext.js";

import BookingScanPopup from "../BookingScanPopup.js";

const HeaderLanding = () => {
  const [isActive, setActive] = useState(false);
  const [isActiveSubMenu, setActiveSubMenu] = useState(false);
  const [isActiveSecondSubMenu, setActiveSecondSubMenu] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const { productTypeData, treatmentTypeData } = useConfig();
  const [phoneNumber, setPhoneNumber] = useState("1800 309 5252");

  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search);
    const DID = urlParams.get("DID");
    const utmMedium = urlParams.get("utm_medium");

    if (
      !(
        (window.location.pathname === "/smile-test-new" ||
          window.location.pathname === "/smile-assessment") &&
        utmMedium === "pmax"
      )
    ) {
      if (DID) {
        setPhoneNumber(DID);
      }
    }
  }, []);

  useEffect(() => {
    document.body.classList.remove("menu-open");

    const handleClickOutside = (event) => {
      if (
        !event.target.closest(".mb_menu") &&
        !event.target.closest(".btn_menu")
      ) {
        closeToggle();
      }
    };

    document.body.addEventListener("click", handleClickOutside);

    return () => {
      document.body.removeEventListener("click", handleClickOutside);
    };
  }, []);

  const closeToggle = () => {
    if (window.innerWidth > 1200) {
      document.querySelector(".hdr_mn").classList.remove("active");
      document.body.classList.remove("menu-open");
      document.querySelector(".mb_menu .close_menu").classList.remove("active");
      document.querySelector("header .blackbg").classList.remove("active");
    } else {
      document.body.classList.remove("menu-open");
      document.querySelector(".mb_menu").classList.remove("active");
      document.querySelector(".mb_menu .close_menu").classList.remove("active");
      document.querySelector("header .blackbg").classList.remove("active");
    }
  };

  const toggleClass = () => {
    if (window.innerWidth > 1200) {
      if (document.querySelector(".hdr_mn").classList.contains("active")) {
        document.querySelector(".hdr_mn").classList.remove("active");
        document.body.classList.remove("menu-open");
        document.querySelector("header .blackbg").classList.remove("active");
        document
          .querySelector(".mb_menu .close_menu")
          .classList.remove("active");
      } else {
        document.querySelector(".hdr_mn").classList.add("active");
        document.body.classList.add("menu-open");
        document.querySelector("header .blackbg").classList.add("active");
        document.querySelector(".mb_menu .close_menu").classList.add("active");
      }
    } else {
      if (document.querySelector(".mb_menu").classList.contains("active")) {
        document.body.classList.remove("menu-open");
        document.querySelector(".mb_menu").classList.remove("active");
        document.querySelector(".mb_menu").style.display = "none";
        document.querySelector("header .blackbg").classList.remove("active");
        document
          .querySelector(".mb_menu .close_menu")
          .classList.remove("active");
      } else {
        document.body.classList.add("menu-open");
        document.querySelector(".mb_menu").classList.add("active");
        document.querySelector(".mb_menu").style.display = "block";
        document.querySelector("header .blackbg").classList.add("active");
        document.querySelector(".mb_menu .close_menu").classList.add("active");
      }
    }
  };

  const handleSecondMenuClick = () => {
    setActiveSecondSubMenu(!isActiveSecondSubMenu);
  };

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY || document.documentElement.scrollTop;
      const body = document.querySelector("body");
      if (scrollTop > 48) {
        body.classList.add("scroll");
      } else {
        body.classList.remove("scroll");
      }
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const handleMenuClick = () => {
    setActiveSubMenu(!isActiveSubMenu);
  };
  const handleProductClick = (newPath) => {
    closeToggle();
  };

  return (
    <>
      {/* <Schema />   */}
      <header>
        <div className="container clearfix">
          <span className="lt">
            <img
              src="/images/logo.svg"
              alt="logo-img"
              fetchpriority="high"
              loading="lazy"
            />
          </span>

          <div className="blackbg"></div>
          <div className="mb_menu">
            <img
              onClick={closeToggle}
              className="close_menu"
              src="/images/ic_cross_wh.svg"
              alt="close-img"
              fetchpriority="high"
              loading="lazy"
            />
            <div className="md clearfix">
              <div className="mn has_menu"></div>
              <div className="mn has_menu"></div>
              <div className="mn"></div>
              <div className="mn"></div>
            </div>
            <div className="hdr_mn">
              <div className="container">
                <div className="dv_tp">
                  <div className="md_new clearfix">
                    <div
                      className={
                        isActiveSubMenu ? "mn has_menu active" : "mn has_menu"
                      }
                      onClick={handleMenuClick}
                    >
                      <Link className="lk">Products</Link>
                      <div
                        className={isActiveSubMenu ? "mn_lk active" : "mn_lk"}
                      >
                        {productTypeData.map((item, index) => (
                          <Link
                            onClick={() => handleProductClick(item.name)}
                            key={index}
                            to={`/${item.name.toLowerCase()}`}
                          >
                            {item.name}
                          </Link>
                        ))}
                      </div>
                    </div>

                    <div
                      className={
                        isActiveSecondSubMenu
                          ? "mn has_menu active"
                          : "mn has_menu"
                      }
                      onClick={handleSecondMenuClick}
                    >
                      <Link className="lk">Treatments</Link>
                      {treatmentTypeData
                        ?.filter((treat, index) => treat.linking_status === 1)
                        .map((treat, index) => {
                          return (
                            <div
                              className={
                                isActiveSecondSubMenu ? "mn_lk active" : "mn_lk"
                              }
                              key={index}
                            >
                              <Link to={`/treatment/${treat.treatment_slug}`}>
                                {treat.treatment_name}
                              </Link>
                            </div>
                          );
                        })}
                    </div>

                    <div className="mn">
                      <Link to="/location" className="lk">
                        Find a Clinic
                      </Link>
                    </div>
                    <div className="mn">
                      <div className="lk bs" 
                      // onClick={() => setIsOpen(true)}
                      >
                         <Link to="/book-scan" className="lk">
                        Book a Scan
                        </Link>
                      </div>
                    </div>
                  </div>
                  <Link to="/about-us">Who We Are</Link>
                  <Link to="/media">Media</Link>
                  <Link to="/blog">Our Blogs</Link>
                  <Link to="/careers">Careers</Link>
                  {/* <Link to= "/testimonials">Testimonials</Link> */}
                  <Link to="/location">Location</Link>
                  <Link to="/faqs">FAQs</Link>
                </div>
                <div className="dv">
                  <div className="ttl">Reach Out to Us</div>
                  <Link className="lk1" to={`tel:${phoneNumber}`}>
                    {phoneNumber}
                  </Link>
                  <Link className="lk2" to="mailto:support@whistle.in">
                    support@whistle.in
                  </Link>
                  <div className="ics">
                    <Link to="https://www.instagram.com/whistle.india.in/">
                      <img
                        src="/images/ic_insta.svg"
                        alt="insta-img"
                        loading="lazy"
                        fetchpriority="high"
                      />
                    </Link>
                    <Link to="https://www.facebook.com/Whistle.india.in/">
                      <img
                        src="/images/ic_facebook.svg"
                        alt="facebook-img"
                        loading="lazy"
                        fetchpriority="high"
                      />
                    </Link>
                    <Link to="https://www.youtube.com/@Whistle_In">
                      <img
                        src="/images/ic_youtube.png"
                        alt="youtube-img"
                        loading="lazy"
                        fetchpriority="high"
                      />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="rt">
            <Link
              className="lk1"
              to="https://wa.me/9319995274"
              target="_blank"
              rel="noopener noreferrer"
              style={{ display: 'none' }}
            ></Link>
            <Link
              className="lk2"
              to={`tel:${
                phoneNumber.startsWith("+") ? phoneNumber : `+${phoneNumber}`
              }`}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span>
                {phoneNumber.startsWith("+") ? phoneNumber : `+${phoneNumber}`}
              </span>
            </Link>
            {/* <div
              className={isActive ? "btn_menu active" : "btn_menu"}
              onClick={toggleClass}
            > */}
            {/* <span>Menu</span> */}
            {/* </div> */}
          </div>
        </div>

        <BookingScanPopup
          isOpen={isOpen}
          onClose={() => setIsOpen(false)}
          selectedProduct={0}
        />
      </header>
    </>
  );
};

export default HeaderLanding;
