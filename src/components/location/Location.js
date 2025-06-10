import React, { useEffect, useState, useRef } from "react";
import { Link } from "react-router-dom";
import axios from "axios";

import Header from "../layouts/Header.js";
import Footer from "../layouts/Footer.js";
import Loading from "../Loading.js";
import BookingPopup from "../BookingPopup.js";
import MetaTags from "../MetaTags.js";
import Schema from "../Schema/Schema.js";
import { dentistSchema } from "../Schema/Schemas.js";
import DynamicWebPageSchema from "../Schema/DynamicWebpageSchema.js";

const Location = () => {
  const citySearch = useRef(null);
  const pincodeSearch = useRef(null);
  const [search, setSearch] = useState(false);
  const [location, setLocation] = useState([]);
  const [popularCity, setPopularCity] = useState([]);
  const [city, setCity] = useState("search your city");
  const [inputLocation, setInputLocation] = useState("");
  const [inputPinCode, setInputPinCode] = useState("");

  const [clinicData, setClnicData] = useState([]);
  const [loading, setLoading] = useState(true);
  const searchMenuRef = useRef(null);
  const [loadingData, setLoadingData] = useState(true);
  const [isOpen, setIsOpen] = useState(false);
  const [bookedClinic, setBookedClinic] = useState(null);
  const [cms, setCms] = useState([]);
  const [galleryData, setGalleryData] = useState([]);

  const [suggestions, setSuggestions] = useState([]);
  const inputRef = useRef(null);
  const [focusedSuggestionIndex, setFocusedSuggestionIndex] = useState(-1);

  const [suggestionsPinCode, setSuggestionsPinCode] = useState([]);
  const pinCodeInputRef = useRef(null);
  const [focusedPinCodeSuggestionIndex, setFocusedPinCodeSuggestionIndex] =
    useState(-1);
  const [searchInitiated, setSearchInitiated] = useState(false);
  const [btnClick, setBtnClick] = useState(true);

  useEffect(() => {
    const scrollToTop = () => {
      setTimeout(() => {
        window.scrollTo(0, 0);
      }, 100);
    };

    scrollToTop();
  }, []);

  useEffect(() => {
    const getCity = async () => {
      try {
        const result = await axios.get(
          `${process.env.REACT_APP_API_URL}location`
        );
        const data = result.data.data;
        const popular = data.filter((item) => item.popular === 1);
        setLocation(data);
        setPopularCity(popular);
      } catch (error) {
        console.error("Error fetching location data:", error);
      } finally {
        setLoading(false);
      }
    };
    getCity();
  }, []);

  useEffect(() => {
    if (btnClick) {
      searchClinic();
    } else {
      localStorage.clear("clinicData");
      searchClinic();
    }
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      const galleryResponse = await axios.get(
        `${process.env.REACT_APP_API_URL}gallery`
      );
      const galleryDatas = galleryResponse?.data?.data;
      const filteredGalleryData = galleryDatas?.filter(
        (item) => item.gallery_category_id === 38
      );

      setGalleryData(filteredGalleryData);

      const cmsResponse = await axios.get(
        `${process.env.REACT_APP_API_URL}cms`
      );
      const cmsData = cmsResponse?.data?.data?.filter(
        (item) => item.slug === "location"
      );
      setCms(cmsData);
    } catch (error) {
      console.error("Error fetching data:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const getLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const { latitude, longitude } = position.coords;
          nearMeClinic(latitude, longitude);
        },
        (error) => {
          console.error("Error getting location:", error);
        }
      );
    } else {
      console.error("Geolocation is not supported by this browser.");
    }
  };

  const handleKeyPress = (event) => {
    if (event.key === "Enter") {
      searchClinic();
    }
  };

  const handlePincodeKeyPress = (event) => {
    if (event.key === "Enter") {
      searchClinic();
    }
  };

  const handleOnSelect = (item) => {
    setBtnClick(false);
    if (item === "All City") {
      setCity("search your city");
    } else {
      setCity(item.city);
    }
    setSearch(false);
  };

  useEffect(() => {
    const handleOutsideClick = (event) => {
      if (
        searchMenuRef.current &&
        !searchMenuRef.current.contains(event.target)
      ) {
        setSearch(false);
      }
    };

    document.addEventListener("mousedown", handleOutsideClick);

    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
    };
  }, [searchMenuRef]);

  const searchClinic = async () => {
    try {
      setSearchInitiated(true);
      setLoadingData(true);
      setSuggestions([]);
      setFocusedSuggestionIndex(-1);
      setSuggestionsPinCode([]);
      setFocusedPinCodeSuggestionIndex(-1);

      let query = `${city}`;

      if (inputPinCode !== "") {
        query = inputPinCode;
      }

      if (inputLocation !== "") {
        if (city === "All City" || city === "search your city") {
          query = inputLocation;
        } else {
          query = `${city}+${inputLocation}`;
        }
      }

      if (
        (city === "All City" || city === "search your city") &&
        inputPinCode === "" &&
        inputLocation === ""
      ) {
        if (!btnClick) {
          localStorage.clear("clinicData");
        }
        const clinicResult = await axios({
          method: "get",
          url: `${process.env.REACT_APP_API_URL}allClinicList`,
          headers: {
            "Content-Type": "application/json",
          },
        });
        if (clinicResult.status === 200) {
          setClnicData(clinicResult?.data?.data);
        }
      } else if (
        (city === "All City" || city === "search your city") &&
        inputPinCode !== "" &&
        inputLocation === ""
      ) {
        localStorage.clear("clinicData");

        let q =
          typeof pincodeSearch.current !== "object" && pincodeSearch !== null
            ? pincodeSearch.current
            : query;

        const result = await axios.get(
          `https://geocode.search.hereapi.com/v1/geocode?q=${q}&apiKey=${process.env.REACT_APP_GEO_API_KEY}`
        );

        const clinicResult = await axios({
          method: "post",
          url: `${process.env.REACT_APP_API_URL}clinic`,
          headers: {
            "Content-Type": "application/json",
          },
          data: {
            latitude: result.data.items[0].position.lat,
            longitude: result.data.items[0].position.lng,
          },
        });
        if (clinicResult.status === 200) {
          setClnicData(clinicResult?.data?.data);
        }
      } else if (
        (city === "All City" || city === "search your city") &&
        inputPinCode === "" &&
        inputLocation !== ""
      ) {
        localStorage.clear("clinicData");
        let q =
          typeof citySearch.current !== "object" && citySearch !== null
            ? citySearch.current
            : inputLocation;

        const result = await axios.get(
          `https://geocode.search.hereapi.com/v1/geocode?q=${q}&apiKey=${process.env.REACT_APP_GEO_API_KEY}`
        );

        const clinicResult = await axios({
          method: "post",
          url: `${process.env.REACT_APP_API_URL}clinic`,
          headers: {
            "Content-Type": "application/json",
          },
          data: {
            latitude: result.data.items[0].position.lat,
            longitude: result.data.items[0].position.lng,
          },
        });
        if (clinicResult.status === 200) {
          setClnicData(clinicResult?.data?.data);
        }
      } else if (
        (city === "All City" || city === "search your city") &&
        inputLocation !== "" &&
        inputPinCode !== ""
      ) {
        localStorage.clear("clinicData");
        let q =
          typeof citySearch.current !== "object" && citySearch !== null
            ? citySearch.current
            : inputLocation;

        const result = await axios.get(
          `https://geocode.search.hereapi.com/v1/geocode?q=${q}&apiKey=${process.env.REACT_APP_GEO_API_KEY}`
        );

        const clinicResult = await axios({
          method: "post",
          url: `${process.env.REACT_APP_API_URL}clinic`,
          headers: {
            "Content-Type": "application/json",
          },
          data: {
            latitude: result.data.items[0].position.lat,
            longitude: result.data.items[0].position.lng,
          },
        });
        if (clinicResult.status === 200) {
          setClnicData(clinicResult?.data?.data);
        }
      } else if (
        (city !== "All City" || city !== "search your city") &&
        inputLocation !== ""
      ) {
        localStorage.clear("clinicData");
        let q =
          typeof citySearch.current !== "object" && citySearch !== null
            ? citySearch.current
            : query;

        const result = await axios.get(
          `https://geocode.search.hereapi.com/v1/geocode?q=${q}&apiKey=${process.env.REACT_APP_GEO_API_KEY}`
        );

        const clinicResult = await axios({
          method: "post",
          url: `${process.env.REACT_APP_API_URL}clinic`,
          headers: {
            "Content-Type": "application/json",
          },
          data: {
            latitude: result.data.items[0].position.lat,
            longitude: result.data.items[0].position.lng,
          },
        });
        if (clinicResult.status === 200) {
          setClnicData(clinicResult?.data?.data);
        }
      } else if (city !== "All City" || city !== "search your city") {
        localStorage.clear("clinicData");
        const result = await axios.get(
          `https://geocode.search.hereapi.com/v1/geocode?q=${query}&apiKey=${process.env.REACT_APP_GEO_API_KEY}`
        );

        const clinicResult = await axios({
          method: "post",
          url: `${process.env.REACT_APP_API_URL}clinic`,
          headers: {
            "Content-Type": "application/json",
          },
          data: {
            latitude: result.data.items[0].position.lat,
            longitude: result.data.items[0].position.lng,
          },
        });
        if (clinicResult.status === 200) {
          setClnicData(clinicResult?.data?.data);
        }
      }
    } catch (error) {
      console.error("Error finding clinics near your location:", error);
    } finally {
      setLoadingData(false);
    }
  };

  const nearMeClinic = async (lat, long) => {
    try {
      setLoadingData(true);
      const clinicResult = await axios.post(
        `${process.env.REACT_APP_API_URL}clinic`,
        {
          latitude: lat,
          longitude: long,
        }
      );
      if (clinicResult.status === 200) {
        setClnicData(clinicResult.data.data);

        localStorage.setItem(
          "clinicData",
          JSON.stringify(clinicResult.data.data)
        );
      }
    } catch (error) {
      console.error("Error finding clinics near your location:", error);
    } finally {
      setLoadingData(false);
    }
  };

  useEffect(() => {
    const fetchSuggestions = async () => {
      try {
        const response = await axios.get(
          `https://autocomplete.search.hereapi.com/v1/autocomplete?q=${inputLocation}&limit=10&apiKey=Svn6G67QLE4mzzbsFXZDk2gIOTaIox8G1k4WSsQAMOg&countryCode=INDIA`
        );

        const filteredSuggestions = response.data.items.filter(
          (item) => item.address.countryName === "India"
        );

        if (city !== "All City" && city !== "search your city") {
          const filteredSuggestionsState = filteredSuggestions.filter((item) =>
            item?.address?.label.includes(city)
          );

          setSuggestions(filteredSuggestionsState);
        } else {
          setSuggestions(filteredSuggestions);
        }
      } catch (error) {
        console.error("Error fetching suggestions:", error);
      } finally {
        setLoading(false);
      }
    };

    if (inputLocation.length >= 3) {
      const timeoutId = setTimeout(fetchSuggestions, 300);

      return () => clearTimeout(timeoutId);
    }
  }, [inputLocation]);

  useEffect(() => {
    const fetchPinCodeSuggestions = async () => {
      try {
        const response = await axios.get(
          `https://autocomplete.search.hereapi.com/v1/autocomplete?q=${inputPinCode}&limit=10&apiKey=Svn6G67QLE4mzzbsFXZDk2gIOTaIox8G1k4WSsQAMOg&countryCode=INDIA`
        );
        const filteredSuggestions = response.data.items.filter(
          (item) => item.address.countryName === "India"
        );

        if (city !== "All City" && city !== "search your city") {
          const filteredSuggestionsState = filteredSuggestions?.filter((item) =>
            item?.address?.label.includes(city)
          );

          setSuggestionsPinCode(filteredSuggestionsState);
        } else {
          setSuggestionsPinCode(filteredSuggestions);
        }
      } catch (error) {
        console.error("Error fetching pincode suggestions:", error);
      }
    };
    if (inputPinCode.length >= 5) {
      const timeoutId = setTimeout(fetchPinCodeSuggestions, 300);

      return () => clearTimeout(timeoutId);
    }
  }, [inputPinCode]);

  const handleInputChange = (event) => {
    setInputLocation(event.target.value);
    setSuggestions([]);
    setFocusedSuggestionIndex(-1);
  };

  const handlePinCodeInputChange = (event) => {
    setInputPinCode(event.target.value);
    setSuggestionsPinCode([]);
    setFocusedPinCodeSuggestionIndex(-1);
  };

  const handleInputClick = () => {
    setSuggestions([]);
  };
  const handlePinCodeInputClick = () => {
    setSuggestionsPinCode([]);
  };

  const handleSuggestionClick = async (suggestion) => {
    setInputLocation(suggestion?.address?.label);
    setSuggestions([]);
    setFocusedSuggestionIndex(-1);
    inputRef.current.blur();
    citySearch.current = suggestion?.address?.label;
    await searchClinic();
    localStorage.clear("clinicData");
  };

  const handlePinCodeSuggestionClick = async (suggestion) => {
    setInputPinCode(suggestion?.address?.label);
    setSuggestionsPinCode([]);
    setFocusedPinCodeSuggestionIndex(-1);
    pinCodeInputRef.current.blur();
    pincodeSearch.current = suggestion?.address?.label;
    await searchClinic();
    localStorage.clear("clinicData");
  };

  const handleKeyDown = (event) => {
    if (event.key === "ArrowDown") {
      event.preventDefault();

      setFocusedSuggestionIndex((prevIndex) =>
        Math.min(prevIndex + 1, suggestions.length - 1)
      );
    } else if (event.key === "ArrowUp") {
      event.preventDefault();

      setFocusedSuggestionIndex((prevIndex) => Math.max(prevIndex - 1, -1));
    } else if (event.key === "Enter" && focusedSuggestionIndex !== -1) {
      event.preventDefault();

      handleSuggestionClick(suggestions[focusedSuggestionIndex]);
    }
  };

  const handlePinCodeKeyDown = (event) => {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      setFocusedPinCodeSuggestionIndex((prevIndex) =>
        Math.min(prevIndex + 1, suggestionsPinCode.length - 1)
      );
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setFocusedPinCodeSuggestionIndex((prevIndex) =>
        Math.max(prevIndex - 1, -1)
      );
    } else if (event.key === "Enter" && focusedPinCodeSuggestionIndex !== -1) {
      event.preventDefault();
      handlePinCodeSuggestionClick(
        suggestionsPinCode[focusedPinCodeSuggestionIndex]
      );
    }
  };

  const storedClinicData = JSON.parse(localStorage.getItem("clinicData"));
  const c1 = !storedClinicData;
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
      <Schema schemaData={dentistSchema} />
      <DynamicWebPageSchema pageType="location" data={cms[0]} />

      {loading ? (
        <Loading />
      ) : (
        <>
          <div className="pgLocation">
            <section className="breadcrumbs">
              <div className="container clearfix">
                <div className="dv">
                  <Link to="/">Home</Link>
                </div>
                <div className="dv">Location</div>
              </div>
            </section>
            <section className="section sec1">
              <div className="container">
                <div className="ct">
                  <div className="title">
                    <h1
                      dangerouslySetInnerHTML={{ __html: cms[0]?.hedding1 }}
                    />
                    <h3> {cms[0]?.subhedding1}</h3>
                  </div>
                  <div className="grd clearfix">
                    <div className="dv">
                      <div className="lbl">Search by current location</div>
                      <div className="tx" onClick={getLocation}>
                        Near Me
                      </div>
                    </div>
                    <div className="dv">
                      <div className="lbl">Search by city</div>
                      <div className="bx bx-1">
                        <div className="l" onClick={() => setSearch(true)}>
                          <div className="tx">{city}</div>
                        </div>
                        <div className="r">
                          <input
                            className="input-1"
                            type="text"
                            placeholder="enter your location"
                            onChange={handleInputChange}
                            value={inputLocation}
                            onKeyPress={handleKeyPress}
                            onClick={handleInputClick}
                            onFocus={handleInputClick}
                            onKeyDown={handleKeyDown}
                            ref={inputRef}
                          />
                          <ul
                            className="suggestion-list-ul"
                            style={{
                              position: "absolute",
                              width: "100%",
                              top: "100%",
                              left: "0%",
                              zIndex: 1,
                              background: "#fff",
                              listStyle: "none",
                              padding: 0,
                              margin: 0,
                              border: "1px  #ccc",
                              // boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
                              borderRadius: "15px",
                              display:
                                suggestions.length &&
                                inputRef.current === document.activeElement
                                  ? "block"
                                  : "none",
                            }}
                          >
                            {suggestions.map((suggestion, index) => (
                              <li
                                ref={citySearch}
                                key={suggestion.id}
                                className="suggestion-list-li"
                                style={{
                                  padding: "5px 10px",
                                  cursor: "pointer",
                                  borderBottom: "1px solid #eee",
                                  backgroundColor:
                                    index === focusedSuggestionIndex
                                      ? "#f0f0f0"
                                      : "transparent",
                                }}
                                onClick={() =>
                                  handleSuggestionClick(suggestion)
                                }
                              >
                                {suggestion?.address?.label}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>

                      {search && location.length > 0 && (
                        <div ref={searchMenuRef} className="srch_menu">
                          {popularCity.length > 0 && (
                            <div className="pcity">
                              <label>Popular City</label>
                              <ul>
                                <li
                                  className="popular-city"
                                  onClick={() => handleOnSelect("All City")}
                                  onKeyDown={(event) => {
                                    if (event.key === "Enter") {
                                      handleOnSelect("All City");
                                      searchClinic();
                                    }
                                  }}
                                  tabIndex={0}
                                  role="button"
                                >
                                  All City
                                </li>
                                {popularCity.map((item, index) => (
                                  <li
                                    className="popular-city"
                                    onClick={() => handleOnSelect(item)}
                                    onKeyDown={(event) => {
                                      if (event.key === "Enter") {
                                        handleOnSelect(item);
                                        searchClinic();
                                      }
                                    }}
                                    key={index}
                                    tabIndex={0}
                                    role="button"
                                  >
                                    {item.city}
                                  </li>
                                ))}
                              </ul>
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                    <div className="dv">OR</div>
                    <div className="dv">
                      <div className="lbl">Search by pincode</div>
                      <div className="bx bx-1">
                        <div className="r">
                          <input
                            className="input-1"
                            type="text"
                            placeholder="enter your pincode"
                            onChange={handlePinCodeInputChange}
                            value={inputPinCode}
                            onKeyPress={handlePincodeKeyPress}
                            onClick={handlePinCodeInputClick}
                            onFocus={handlePinCodeInputClick}
                            onKeyDown={handlePinCodeKeyDown}
                            ref={pinCodeInputRef}
                          />
                          <ul
                            className="suggestion-list-ul"
                            style={{
                              position: "absolute",
                              width: "100%",
                              top: "100%",
                              left: "0%",
                              zIndex: 1,
                              background: "#fff",
                              listStyle: "none",
                              padding: 0,
                              margin: 0,
                              border: "1px  #ccc",
                              // boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
                              borderRadius: "15px",
                              display:
                                suggestionsPinCode.length &&
                                pinCodeInputRef.current ===
                                  document.activeElement
                                  ? "block"
                                  : "none",
                            }}
                          >
                            {suggestionsPinCode.map((suggestion, index) => (
                              <li
                                ref={pincodeSearch}
                                key={suggestion.id}
                                className="suggestion-list-li"
                                style={{
                                  padding: "5px 10px",
                                  cursor: "pointer",
                                  borderBottom: "1px solid #eee",
                                  backgroundColor:
                                    index === focusedPinCodeSuggestionIndex
                                      ? "#f0f0f0"
                                      : "transparent",
                                }}
                                onClick={() =>
                                  handlePinCodeSuggestionClick(suggestion)
                                }
                              >
                                {suggestion?.address?.label}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>
                    <div className="dv">
                      <Link className="btn_1" onClick={searchClinic}>
                        Find a clinic
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </section>
            {searchInitiated && loadingData ? (
              <div style={{ marginBottom: "250px", position: "relative" }}>
                <div
                  style={{
                    position: "absolute",
                    top: "70%",
                    left: "50%",
                    transform: "translate(-50%, -50%)",
                    zIndex: 999,
                  }}
                >
                  <Loading />
                </div>
              </div>
            ) : (
              <section className="section sec2">
                <div className="container">
                  {clinicData.length > 0 ? (
                    <div>
                      <div className="title">
                        <h2
                          dangerouslySetInnerHTML={{ __html: cms[0]?.content }}
                        />
                        <h3></h3>
                      </div>
                      {c1 ? (
                        <div className="grd">
                          {clinicData.slice(0, 9).map((data, index) => {
                            return (
                              <div className="item" key={index}>
                                <div className="pc">
                                <Link
                                    to={`/location/${data.clinic_name_slug}`}
                                    
                                >
                                  <img
                                    src={galleryData[index]?.image_url}
                                    alt={galleryData[index]?.img_alt_text}
                                    title={galleryData[index]?.img_title}
                                  />
                                  </Link>
                                </div>
                                <div className="tx">{data.clinic_name}</div>
                                <div className="minheight">
                                  <div className="li ic1">{data.location}</div>
                                  <div className="li ic2">
                                    All Days Open
                                    <br />({data.clinic_start_hr} AM - 08:00 PM){" "}
                                    <br></br>
                                    {data.closed_days
                                      ? `${data.closed_days} (CLOSED)`
                                      : null}
                                  </div>
                                </div>
                                <div className="lks">
                                  <Link
                                    to={`/location/${data.clinic_name_slug}`}
                                    className="btn_1"
                                  >
                                    View Details
                                  </Link>
                                  <div
                                    className="btn_1"
                                    onClick={() => {
                                      setIsOpen(true);
                                      setBookedClinic(data);
                                    }}
                                  >
                                    Book Now
                                  </div>
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      ) : (
                        <div className="grd">
                          {storedClinicData.slice(0, 9).map((data, index) => {
                            return (
                              <div className="item" key={index}>
                                <div className="pc">
                                  <img
                                    src={galleryData[index]?.image_url}
                                    alt={galleryData[index]?.img_alt_text}
                                    title={galleryData[index]?.img_title}
                                  />
                                </div>
                                <div className="tx">{data.clinic_name}</div>
                                <div className="li ic1">{data.location}</div>
                                <div className="li ic2">
                                  All Days Open({data.clinic_start_hr} AM -{" "}
                                  08:00 PM)
                                  <br></br>
                                  {data.closed_days
                                    ? `${data.closed_days} (CLOSED)`
                                    : null}
                                </div>
                                <div className="lks">
                                  <Link
                                    to={`/location/${data.clinic_name}`}
                                    className="btn_1"
                                  >
                                    View Details
                                  </Link>
                                  <Link
                                    className="btn_1"
                                    onClick={() => {
                                      setIsOpen(true);
                                      setBookedClinic(data);
                                    }}
                                  >
                                    Book Now
                                  </Link>
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  ) : null}
                </div>
              </section>
            )}
          </div>
          <BookingPopup
            isOpen={isOpen}
            onClose={() => setIsOpen(false)}
            selectedClinic={bookedClinic}
            isFormType={"appointment"}
          />
        </>
      )}
      <Footer />
    </>
  );
};
export default Location;
