import Header from "../layouts/Header.js";
import Footer from "../layouts/Footer.js";
import Loading from "../Loading.js";
import axios from "axios";

import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import StarRatings from "react-star-ratings";
import { Swiper, SwiperSlide } from "swiper/react";

// Import Swiper styles
import "swiper/css";
import "swiper/css/effect-fade";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "swiper/css/autoplay";
// import required modules

import BookingPopup from "../BookingPopup.js"; // Import the Popup component

import Faq from "../Faq.js"; // Import the Popup component

import MetaTags from "../MetaTags.js";
import MetaTagsNew from "../MetaTagsNew.js";
import DynamicDentistSchema from "../Schema/DynamicDentistSchema.js";
import DynamicWebPageSchema from "../Schema/DynamicWebpageSchema.js";
import WhistleContentClinic from "../ClinicPageContent.js";

const LocationDetails = () => {
  const { name } = useParams(); // Access the id parameter from the URL
  const [loading, setLoading] = useState(true);
  const [clinicData, setClinicData] = useState(null);
  const [clinicDoctorData, setClinicDoctorData] = useState(null);
  const [isOpen, setIsOpen] = useState(false);
  const [galleryData, setGalleryData] = useState([]);
  const [mapLoaded, setMapLoaded] = useState(false);
  const [cityList, setCityList] = useState([]);
  const [mduDoctorsData, setMduDoctosData] = useState([]);
  const [reviewData, setReviewData] = useState([]);

  useEffect(() => {
    clinicDetails();
  }, []);

  useEffect(() => {
    // Scroll to the top of the page after a short delay
    const scrollToTop = () => {
      setTimeout(() => {
        window.scrollTo(0, 0);
      }, 100);
    };

    // Call the scrollToTop function when the component mounts
    scrollToTop();
  }, []);

  const clinicDetails = async () => {
    try {
      setLoading(true);

      const clinicPromise = axios.get(
        `${process.env.REACT_APP_API_URL}clinic/${name}`
      );
      const clinicResponse = await clinicPromise;
      const clinic_id = clinicResponse?.data?.data?.clinic_id;

      if (clinic_id) {
        const clinicDoctorPromise = axios.get(
          `${process.env.REACT_APP_API_URL}clinicDoctor/${clinic_id}`
        );
        const clinicDoctorResponse = await clinicDoctorPromise;

        const mduDoctorPromise = axios.get(
          `${process.env.REACT_APP_API_URL}getMDUdoctors/${clinic_id}`
        );

        const reviewDataPromise = axios.get(
          `${process.env.REACT_APP_API_URL}reviewData/${clinic_id}`
        );

        const mduDoctorResponse = await mduDoctorPromise;

        const reviewDataResponse = await reviewDataPromise;

        setClinicDoctorData(clinicDoctorResponse.data.data);
        setMduDoctosData(mduDoctorResponse.data.data);
        setReviewData(reviewDataResponse.data.data.clinicWiseData);
      }

      setClinicData(clinicResponse?.data?.data);
    } catch (e) {
      console.error(e.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      const productGalleryPromise = await axios.get(
        `${process.env.REACT_APP_API_URL}gallery`
      );
      const cityListResponse = await axios.get(
        `${process.env.REACT_APP_API_URL}location`
      );
      setGalleryData(productGalleryPromise.data.data);
      setCityList(cityListResponse.data.data);
    } catch (error) {
      console.error("Error fetching data:", error);
    } finally {
      setLoading(false);
    }
  };

  // useEffect(() => {
  //   if (clinicData && !mapLoaded) {
  //     loadMap();
  //     setMapLoaded(true);
  //   }
  // }, [clinicData, mapLoaded]);

  useEffect(() => {
    // Load HERE Maps scripts if not already loaded
    if (typeof window.H === "undefined") {
      loadHEREMapsScripts();
    } else if (clinicData && !mapLoaded) {
      loadMap();
      setMapLoaded(true);
    }
  }, [clinicData, mapLoaded]);

  const loadHEREMapsScripts = () => {
    const scriptUrls = [
      "https://js.api.here.com/v3/3.1/mapsjs-core.js",
      "https://js.api.here.com/v3/3.1/mapsjs-service.js",
      "https://js.api.here.com/v3/3.1/mapsjs-ui.js",
      "https://js.api.here.com/v3/3.1/mapsjs-mapevents.js",
    ];

    const loadScript = (url, onLoad) => {
      const script = document.createElement("script");
      script.src = url;
      script.async = true;
      script.onload = onLoad;
      document.head.appendChild(script);
    };

    const loadScriptsSequentially = (urls, index = 0) => {
      if (index < urls.length) {
        loadScript(urls[index], () => loadScriptsSequentially(urls, index + 1));
      }
    };
    loadScriptsSequentially(scriptUrls);
  };

  const loadMap = () => {
    if (window.H && clinicData) {
      try {
        const platform = new window.H.service.Platform({
          apikey: process.env.REACT_APP_GEO_API_KEY,
        });

        const defaultLayers = platform.createDefaultLayers();
        const map = new window.H.Map(
          document.getElementById("map"),
          defaultLayers.vector.normal.map,
          {
            center: {
              lat: clinicData.clinic_location_latitude,
              lng: clinicData.clinic_location_longitude,
            },
            zoom: 14,
            pixelRatio: window.devicePixelRatio || 1,
          }
        );

        window.addEventListener("resize", () => map.getViewPort().resize());
        const marker = new window.H.map.Marker({
          lat: clinicData.clinic_location_latitude,
          lng: clinicData.clinic_location_longitude,
        });
        map.addObject(marker);
      } catch (error) {
        console.error("Error initializing map:", error);
      }
    } else {
      console.error(
        "HERE Maps API not loaded correctly or clinicData is missing."
      );
    }
  };

  function getRandomImageByCategory(categoryId) {
    const filteredGalleryData = galleryData?.filter(
      (item) => item.gallery_category_id === categoryId
    );
    if (!filteredGalleryData || filteredGalleryData.length === 0) {
      return null;
    }
    const shuffledGalleryData = filteredGalleryData.sort(
      () => Math.random() - 0.5
    );

    const randomImageObject =
      shuffledGalleryData[
        Math.floor(Math.random() * shuffledGalleryData.length)
      ];
    const { image_url, img_alt_text, img_title } = randomImageObject;

    return (
      <img
        src={image_url}
        alt={img_alt_text || "Default alt text"}
        title={img_title || "Default title"}
      />
    );
  }

  const matchedCity = cityList.find(
    (city) => city.id === parseInt(clinicData?.city)
  );

  const currentPageUrl = window.location.href;

  return (
    <>
      {/* <MetaTags
        title={clinicData?.clinic_name}
        description={`Best Dental and Orthodontic Clinic in ${matchedCity?.city}`}
        keywords="Whistle , Smile  , Clinic  "
        url={currentPageUrl}
      /> */}
      <MetaTagsNew
        title={`Best Dental Clinic in ${clinicData?.clinic_name} for Aligners, Braces, Crowns - Whistle`}
        description={`Looking for a top-rated dentist in ${clinicData?.clinic_name}, Whistle provides high-quality dental care, including aligners, braces, crowns, and more. Book your appointment today.`}
        keywords = {`Dental clinic in ${clinicData?.clinic_name}, Dentists, Dentist in ${clinicData?.clinic_name}, Clinic in ${clinicData?.clinic_name}`}
        url={currentPageUrl}
      />
      <Header />
      <DynamicWebPageSchema pageType="clinics" data={clinicData} />
      <DynamicDentistSchema clinicData={clinicData} />

      {loading ? (
        <Loading />
      ) : (
        <>
          <div className="pgProduct">
            {clinicData ? (
              <>
                <section className="breadcrumbs">
                  <div className="container clearfix">
                    <div className="dv">
                      <Link to="/">Home</Link>
                    </div>
                    <div className="dv">
                      <Link to="/location">Location</Link>
                    </div>
                    <div className="dv">{clinicData.clinic_name}</div>
                  </div>
                </section>

                <section className="sec10">
                  <div className="container">
                    <div className="title">
                      <h1>
                        Best Dental and Orthodontic Clinic in <br />
                        <span>{matchedCity && matchedCity?.city}</span>
                      </h1>
                      <h3>
                        Working on your smile, before we get to your teeth
                      </h3>
                      <div
                        className="btn_1"
                        style={{ cursor: "pointer" }}
                        onClick={() => setIsOpen(true)}
                      >
                        Book A Free Consultation
                      </div>
                    </div>
                    <div className="clearfix tp">
                      <div className="dv1">{getRandomImageByCategory(39)}</div>
                      <div className="dv2">
                        <div className="pc1">
                          {getRandomImageByCategory(40)}
                        </div>
                        <div className="pc2">
                          {getRandomImageByCategory(41)}
                        </div>
                      </div>
                      <div className="clear"></div>
                    </div>

                    <div className="md">
                      <div className="t1">{clinicData.location}</div>
                      <div className="t2">
                        {/* {clinicData.open_days} ({clinicData.clinic_timings}){" "} */}
                        All Days Open({clinicData.clinic_start_hr} AM - 08:00
                        PM){" "}
                        {clinicData.closed_days
                          ? `${clinicData.closed_days} (CLOSED)`
                          : null}
                      </div>

                      <div className="t3">{clinicData.contact_no}</div>
                      <div className="t4">
                        <div
                          className="btn_1"
                          style={{ cursor: "pointer" }}
                          onClick={() => setIsOpen(true)}
                        >
                          Book Now
                        </div>
                      </div>
                    </div>
                    <div className="bt">
                      <div className="dv">Contemporary space</div>
                      <div className="dv">Tranquil and calming</div>
                      <div className="dv">Safety guaranteed</div>
                      <div className="dv">Comfortable zone</div>
                    </div>
                  </div>
                </section>

                <section className="section sec11">
                  <div className="container">
                    <div className="bx">
                      <div className="lt">
                        <div className="t1">Overview</div>
                        <div className="dv">
                          <div className="ic">
                            <img src="/images/ic_timer.svg" alt="timer-img" />
                          </div>
                          <div className="t2">Waiting Time</div>
                          <div className="t3">~15 minutes</div>
                        </div>
                        <div className="dv">
                          <div className="ic">
                            <img src="/images/ic_lang.svg" alt="ic-lang-img" />
                          </div>
                          <div className="t2">Languages Spoken</div>
                          <div className="t3">
                            {/* {clinicData.language_spoken} */}
                            Hindi, English
                          </div>
                        </div>
                        <div className="dv">
                          <div className="ic">
                            <img src="/images/ic_timer.svg" alt="timer-img" />
                          </div>
                          <div className="t2">10X Safety Protocols</div>
                          {/* <a
                            href="https://clovedental.in/10x-safety-at-clove"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="t3"
                          > */}
                            See all protocols
                          {/* </a> */}
                        </div>
                        <div className="dv">
                          <div className="ic">
                            <img
                              src="/images/ic_serv.svg"
                              alt="ic-server-img"
                            />
                          </div>
                          <div className="t2">Services Offered</div>
                          <div className="t3">Orthodontics and 14+ more</div>
                        </div>
                        <div className="dv">
                          <div className="ic">
                            <img src="/images/ic_clock.svg" alt="clock-img" />
                          </div>
                          <div className="t2">Clinic Timings</div>
                          <div className="t3">
                            
                              {" "}
                              All Days Open({clinicData.clinic_start_hr} AM -{" "}
                              08:00 PM){" "}
                              {clinicData.closed_days
                                ? `${clinicData.closed_days} (CLOSED)`
                                : null}
                            
                          </div>
                        </div>
                      </div>
                      <div className="rt">
                        <div className="t1">Location</div>
                        <div className="map">
                          <div id="map" className="map-img"></div>
                        </div>
                        <div className="t2">{clinicData.clinic_name}</div>
                        <div className="t3">{clinicData.location} </div>
                        {clinicData?.location_url && (
                          <a
                            className="lk"
                            href={`https://${clinicData.location_url}`}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            Get Direction
                          </a>
                        )}
                        {/* <Link className="lk" to={clinicData?.location_url}>
                            Get Direction
                          </Link> */}
                      </div>
                    </div>
                  </div>
                </section>

                {mduDoctorsData.length > 0 || clinicDoctorData.length > 0 ? (
                  <section className="section sec12">
                    <div className="container">
                      <div className="title">
                        <h2>
                          Our Network of <span>Renowned Experts</span>
                        </h2>
                      </div>

                      <Swiper
                        pagination={{
                          clickable: true,
                        }}
                        loop={false}
                        breakpoints={{
                          0: {
                            slidesPerView: 1.2,
                            spaceBetween: 16,
                          },
                          767: {
                            slidesPerView: 2.5,
                            spaceBetween: 20,
                          },
                          980: {
                            slidesPerView: 3,
                            spaceBetween: 30,
                          },
                        }}
                        className="mySwiper"
                      >
                        {mduDoctorsData.length > 0 && (
                          <SwiperSlide>
                            <div className="item">
                              <div className="pc">
                                <img
                                  // src={
                                  //   `https://whistle-website.s3.ap-south-1.amazonaws.com/mdu_doctors/${doctor?.employee_code}.png` ||
                                  //   "/images/doctor-icon.jpg"
                                  // }
                                  src={`${process.env.REACT_APP_API_S3}mdu_doctors/${mduDoctorsData[0]?.employee_code}.jpeg`}
                                  onError={(e) => {
                                    e.target.onerror = null;
                                    e.target.src = "/images/doctor-icon.jpg";
                                  }}
                                  alt={mduDoctorsData[0]?.image_alt}
                                />
                                <div className="tgs">
                                  <div className="tg">
                                    {mduDoctorsData[0]?.expert_city}
                                  </div>
                                  <div className="tg">
                                    {mduDoctorsData[0]?.expert_experience}+
                                    Years
                                  </div>
                                </div>
                              </div>
                              <div className="t1">
                                {mduDoctorsData[0]?.expert_name}
                              </div>
                              <div className="t2">
                                ({mduDoctorsData[0]?.degree}) (
                                {mduDoctorsData[0]?.specializations})
                              </div>
                              <Link
                                className="btn_1"
                                to={`/location-MDU-profile/${mduDoctorsData[0]?.expert_name_slug}`}
                              >
                                View Bio
                              </Link>
                            </div>
                          </SwiperSlide>
                        )}
                        {clinicDoctorData.map((doctor, index) => {
                          return (
                            <SwiperSlide key={index}>
                              <div className="item">
                                <div className="pc">
                                  <img
                                    // src={
                                    //   `https://whistle-website.s3.ap-south-1.amazonaws.com/clove_doctors/${doctor?.employee_code}.png` ||
                                    //   "/images/doctor-icon.jpg"
                                    // }
                                    src={`${process.env.REACT_APP_API_S3}clove_doctors/${doctor?.employee_code}.jpeg`}
                                    onError={(e) => {
                                      e.target.onerror = null;
                                      e.target.src = "/images/doctor-icon.jpg";
                                    }}
                                    alt={doctor?.image_alt}
                                    title={doctor?.image_alt}
                                  />
                                  <div className="tgs">
                                    <div className="tg">
                                      {doctor.expert_city}
                                    </div>
                                    <div className="tg">
                                      {doctor.expert_experience}+ Years
                                    </div>
                                  </div>
                                </div>
                                <div className="t1">{doctor.expert_name}</div>
                                <div className="t2">
                                  {doctor.degree} ({doctor.specializations})
                                </div>
                                <Link
                                  className="btn_1"
                                  to={`/location-profile/${doctor?.expert_name_slug}`}
                                >
                                  View Bio
                                </Link>
                              </div>
                            </SwiperSlide>
                          );
                        })}
                      </Swiper>
                    </div>
                  </section>
                ) : (
                  <></>
                )}
                {reviewData.length > 0 ? (
                  <section className="section sec6">
                    <div className="container">
                      <div className="title">
                        <h2>
                          Real People, <span>Real Stories</span>
                        </h2>
                        <h3>
                          Don’t take our word-read what customers have to say
                        </h3>
                      </div>
                      <Swiper
                        pagination={{
                          clickable: true,
                        }}
                        loop={false}
                        breakpoints={{
                          0: {
                            slidesPerView: 1.2,
                            spaceBetween: 16,
                          },
                          767: {
                            slidesPerView: 2.5,
                            spaceBetween: 20,
                          },
                          980: {
                            slidesPerView: 3,
                            spaceBetween: 30,
                          },
                        }}
                        className="mySwiper"
                      >
                        {reviewData.map((review, index) => (
                          <SwiperSlide key={index}>
                            <div className="item">
                              <div className="nm_ct">
                                <div className="pc">
                                  <img
                                    src={review?.profilePhotoUrl}
                                    alt={review?.displayName}
                                    title={review?.displayName}
                                  />
                                </div>
                                <div className="nm">{review?.displayName}</div>
                              </div>
                              <div className="star-rating">
                                <StarRatings
                                  rating={parseFloat(review?.numeric_rating)}
                                  starRatedColor="#ffcc35"
                                  numberOfStars={5}
                                  starDimension="22px"
                                  starSpacing="3px"
                                  name="rating"
                                />
                              </div>
                              <div className="clear"></div>
                              <div className="tx">{review?.comment}</div>
                            </div>
                          </SwiperSlide>
                        ))}
                      </Swiper>
                    </div>
                  </section>
                ) : (
                  <></>
                )}

                <Faq faqCategoryId={3} />
              </>
            ) : (
              <p></p>
            )}
          </div>
          <BookingPopup
            isOpen={isOpen}
            onClose={() => setIsOpen(false)}
            selectedClinic={clinicData}
            selectedDoctor={0}
            isFormType={"consultation"}
          />
        </>
      )}
      <WhistleContentClinic />
      <Footer />
    </>
  );
};

export default LocationDetails;
