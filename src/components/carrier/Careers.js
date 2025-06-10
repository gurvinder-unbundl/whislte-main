import React, { useEffect, useState } from "react";
import Header from "../layouts/Header.js";
import Footer from "../layouts/Footer.js";
import Loading from "../Loading.js";
import axios from "axios";
// import useDocumentMeta from '../useDocumentMeta';
// import { Swiper, SwiperSlide } from 'swiper/react';
import { Link } from "react-router-dom";
import DetailsPopup from "./DetailsPopup.js";
import moment from "moment";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";

// Import Swiper styles
import "swiper/css";
import "swiper/css/effect-fade";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "swiper/css/autoplay";
import MetaTags from "../MetaTags.js";
import DynamicWebPageSchema from "../Schema/DynamicWebpageSchema.js";
import WhistleContentCareer from "../CareerPageContent.js";

const Careers = () => {
  const [loading, setLoading] = useState(true);
  const [isOpen, setIsOpen] = useState(false);
  const [jobListData, setJobListData] = useState([]);
  const [selectedJobData, setSelectedJobData] = useState([]);
  const [activeAccordion, setActiveAccordion] = useState(null);
  const [cityList, setCityList] = useState([]);
  const [selectedCity, setSelectedCity] = useState("");
  const [selectedFilters, setSelectedFilters] = useState({
    operational: false,
    nonOperational: false,
  });
  const [selectedDate, setSelectedDate] = useState(null);
  const [searchInput, setSearchInput] = useState("");
  const [locationInput, setLocationInput] = useState("");
  const [searchClicked, setSearchClicked] = useState(false);
  const [filteredJobs, setFilteredJobs] = useState([]);
  const [sortOption, setSortOption] = useState("");
  const [cms, setCms] = useState([]);
  const [windowWidth, setWindowWidth] = useState(window.innerWidth);
  const [firstGallery, setFirstGallery] = useState([]);

  const toggleAccordion = (index) => {
    setActiveAccordion(activeAccordion === index ? null : index);
  };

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

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const [jobListResponse, cityListResponse, cmsResponse] =
          await Promise.all([
            axios.get(`${process.env.REACT_APP_API_URL}jobList`),
            axios.get(`${process.env.REACT_APP_API_URL}location`),
            axios.get(`${process.env.REACT_APP_API_URL}cms`),
          ]);
        const cmsData = cmsResponse.data.data.filter(
          (item) => item.slug === "careers"
        );
        setCms(cmsData);
        setJobListData(jobListResponse.data.data);
        setCityList(cityListResponse.data.data);
      } catch (error) {
        console.error("Error fetching data:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
    getGalleryData();
  }, []);

  useEffect(() => {
    const handleResize = () => {
      setWindowWidth(window.innerWidth);
    };

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  const changeImageMobile = () => {
    return windowWidth < 767 ? "images/mb_" : "images/";
  };

  // Call changeImageMobile function here
  useEffect(() => {
    changeImageMobile();
  }, [windowWidth]);

  const BannerSlide = React.memo(({ data }) => {
    const { image_url, mobile_img_url, img_alt_text, img_title } = data;
    const title = "Media banner";
    const updatedSrc = windowWidth < 767 ? mobile_img_url : image_url;

    useEffect(() => {
      const image = new Image();
      image.onload = () => {
        setLoading(false); // Set loading to false when the image is loaded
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
          src={updatedSrc}
          alt={img_alt_text}
          title={img_title}
        />
      </div>
    );
  });

  const getGalleryData = async () => {
    const result = await axios.get(`${process.env.REACT_APP_API_URL}gallery`);
    const data = result.data.data;

    const firstGallery = data.filter((item) => item.id === 161);

    setFirstGallery(firstGallery);
  };

  useEffect(() => {
    setFilteredJobs(filterJobsBySearch(filterJobListData()));
  }, [
    jobListData,
    activeAccordion,
    selectedCity,
    selectedFilters,
    selectedDate,
    searchInput,
    locationInput,
    searchClicked,
    sortOption,
  ]);

  const handleCityChange = (event) => {
    setSelectedCity(event.target.value);
  };

  const handleCheckboxChange = (event) => {
    const { name, checked } = event.target;
    setSelectedFilters((prevState) => ({
      ...prevState,
      [name]: checked,
    }));
  };

  const handleDateChange = (date) => {
    setSelectedDate(date);
  };

  const handleSearchChange = () => {
    setSearchClicked(true);
  };

  const handleSearchInputChange = (event) => {
    setSearchInput(event.target.value);
  };

  const handleLocationInputChange = (event) => {
    setLocationInput(event.target.value);
  };

  const clearFilters = () => {
    setSelectedCity("");
    setSelectedDate(null);
    setSearchInput("");
    setLocationInput("");
  };

  const clearCheckboxSelections = () => {
    setSelectedFilters({ operational: false, nonOperational: false });
  };

  const handleClearClick = () => {
    clearFilters();
    clearCheckboxSelections();
  };

  const handleSortChange = (event) => {
    setSortOption(event.target.value);
  };

  const filterJobListData = () => {
    let filteredJobs = jobListData;

    if (activeAccordion >= 0 && selectedCity) {
      filteredJobs = filteredJobs.filter((job) => {
        const cities = job.location_names.split(",");
        return cities.includes(selectedCity);
      });
    }

    if (
      activeAccordion >= 1 &&
      (selectedFilters.operational || selectedFilters.nonOperational)
    ) {
      filteredJobs = filteredJobs.filter((job) => {
        if (selectedFilters.operational && job.skill_type === 1) {
          return true;
        }
        if (selectedFilters.nonOperational && job.skill_type === 2) {
          return true;
        }
        return false;
      });
    }

    if (activeAccordion === 2 && selectedDate) {
      const formattedSelectedDate = moment(selectedDate).format("DD-MM-YYYY");
      filteredJobs = filteredJobs.filter((job) => {
        return (
          formattedSelectedDate === moment(job.posted_date).format("DD-MM-YYYY")
        );
      });
    }

    return filteredJobs;
  };

  const filterJobsBySearch = (jobs) => {
    if (!searchClicked || (!searchInput && !locationInput)) {
      return jobs;
    }
    const filteredJobs = jobs.filter((job) => {
      const searchMatch =
        job.job_title.toLowerCase().includes(searchInput.toLowerCase()) ||
        job.description.toLowerCase().includes(searchInput.toLowerCase()) ||
        job.position_overview
          .toLowerCase()
          .includes(searchInput.toLowerCase()) ||
        job.responsibilities
          .toLowerCase()
          .includes(searchInput.toLowerCase()) ||
        job.qualifications.toLowerCase().includes(searchInput.toLowerCase());

      const locationMatch = job.location_names
        .toLowerCase()
        .includes(locationInput.toLowerCase());

      return searchMatch && locationMatch;
    });

    return filteredJobs;
  };

  const currentDate = moment();
  const openJobs = jobListData.filter(
    (job) => moment(job.expiry_date) >= currentDate
  );
  const openJobsCount = openJobs.length;

  const sortJobs = (jobs) => {
    if (sortOption === "asc") {
      return jobs
        .slice()
        .sort((a, b) => moment(b.posted_date) - moment(a.posted_date));
    } else if (sortOption === "desc") {
      return jobs
        .slice()
        .sort((a, b) => moment(a.posted_date) - moment(b.posted_date));
    } else {
      return jobs;
    }
  };

  const currentPageUrl = window.location.href;
  return (
    <>
      <MetaTags
        title={cms[0]?.meta_tag_title}
        description={cms[0]?.meta_tag_description}
        keywords={cms[0]?.meta_tag_keyword}
        url={currentPageUrl}
      />
      <Header />
      <DynamicWebPageSchema pageType="career" data={cms[0]} />

      {loading ? (
        <Loading />
      ) : (
        <>
          <div className="pgCareer">
            <section className="topbanner">
              {firstGallery.map((data, index) => (
                <BannerSlide key={index} data={data} />
              ))}
              <div className="container">
                <h1>Career</h1>
              </div>
            </section>

            <section className="breadcrumbs" id="sec1">
              <div className="container clearfix">
                <div className="dv">
                  <Link to="/">Home</Link>
                </div>
                <div className="dv">Career</div>
              </div>
            </section>

            <section className="section sec1">
              <div className="container">
                <div className="title">
                  <h2>
                    Forge Your Future: Explore Opportunities and Ignite Your
                    Career Journey with Us!
                  </h2>
                </div>
                <div className="tp">
                  <div className="ct">
                    <div className="dv">
                      <div className="t1">Find Jobs</div>
                      <div>
                        <input
                          className="inp"
                          type="text"
                          placeholder="Job title, skills, keyword"
                          value={searchInput}
                          onChange={handleSearchInputChange}
                        />
                      </div>
                    </div>
                    <div className="dv">
                      <div className="t1">Near Location</div>
                      <div>
                        <input
                          className="inp"
                          type="text"
                          placeholder="city, state"
                          value={locationInput}
                          onChange={handleLocationInputChange}
                        />
                      </div>
                    </div>
                  </div>
                  <div className="lk" onClick={handleSearchChange}>
                    <span>Search</span>
                  </div>
                </div>
                <div className="bt">
                  <div className="lt">
                    <div className="ct">
                      <div className="t1">Filter Results</div>
                      <div className="t2">
                        {openJobsCount} OPEN
                        JOBS&nbsp;&nbsp;&nbsp;|&nbsp;&nbsp;&nbsp;
                        <span onClick={handleClearClick}>Clear Filters</span>
                      </div>
                      <div
                        className={`ac ${
                          activeAccordion === 0 ? "active" : ""
                        }`}
                      >
                        <div
                          className="ac_bt"
                          onClick={() => toggleAccordion(0)}
                        >
                          Location
                        </div>
                        <div className="ac_tx">
                          <div className="location-search-box">
                            <div className="ic">
                              <img src="/images/frm_city.svg" alt="city-img" />
                            </div>
                            <select
                              name="city"
                              value={selectedCity}
                              onChange={handleCityChange}
                            >
                              <option value="">All Cities</option>
                              {cityList.map((city, index) => (
                                <option key={index} value={city.city}>
                                  {city.city}
                                </option>
                              ))}
                            </select>
                          </div>
                        </div>
                      </div>
                      <div
                        className={`ac ${
                          activeAccordion === 1 ? "active" : ""
                        }`}
                      >
                        <div
                          className="ac_bt"
                          onClick={() => toggleAccordion(1)}
                        >
                          Job Functions
                        </div>
                        {activeAccordion === 1 && (
                          <div className="checkbox-container">
                            <label>
                              <input
                                type="checkbox"
                                name="operational"
                                onChange={handleCheckboxChange}
                                checked={selectedFilters.operational}
                              />
                              Operational
                            </label>
                            <label>
                              <input
                                type="checkbox"
                                name="nonOperational"
                                onChange={handleCheckboxChange}
                                checked={selectedFilters.nonOperational}
                              />
                              Non Operational
                            </label>
                          </div>
                        )}
                      </div>
                      <div
                        className={`ac ${
                          activeAccordion === 2 ? "active" : ""
                        }`}
                      >
                        <div
                          className="ac_bt"
                          onClick={() => toggleAccordion(2)}
                        >
                          Posting Date
                        </div>
                        <div className="ac_tx">
                          <DatePicker
                            selected={selectedDate}
                            onChange={handleDateChange}
                            dateFormat="dd/MM/yyyy"
                            placeholderText="Select a date"
                            className="custom-datepicker"
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="rt">
                    <div className="sorts">
                      {/* <span>Sort by:</span>
                                                <select value={sortOption} onChange={handleSortChange}>
                                                    <option value="">Select</option>
                                                    <option value="asc">ASC</option>
                                                    <option value="desc">DESC</option>
                                                </select> */}
                    </div>
                    {sortJobs(filteredJobs).map((job, index) => (
                      <div className="bx" key={index}>
                        <div
                          className="t1"
                          onClick={() => {
                            setIsOpen(true);
                            setSelectedJobData(job);
                          }}
                        >
                          <Link className="job-title-color">
                            {job.job_title}
                          </Link>
                        </div>
                        <div className="t2">
                          <div className="lc">{job.location_names}</div>
                          <div className="dt">
                            Posted on{" "}
                            {moment(job.posted_date).format("DD-MM-YYYY")}
                          </div>
                        </div>
                        {/* <div className="t3">{job.description}</div> */}
                        <Link
                          onClick={() => {
                            setIsOpen(true);
                            setSelectedJobData(job);
                          }}
                          className="btn_1"
                        >
                          Apply Now
                        </Link>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </section>
          </div>
          <DetailsPopup
            isOpen={isOpen}
            onClose={() => setIsOpen(false)}
            jobData={selectedJobData}
            jobList={jobListData}
            heading1={cms[0]?.hedding1}
            subHeading1={cms[0]?.subhedding1}
            heading2={cms[0]?.hedding2}
            subHeading2={cms[0]?.subhedding2}
          />
        </>
      )}
      <WhistleContentCareer />
      <Footer />
    </>
  );
};

export default Careers;
