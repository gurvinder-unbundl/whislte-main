import React, { useState,useRef } from "react";

import HeaderLanding  from "./layouts/HeaderLanding.js";
// import FooterLanding from "./layouts/FooterLanding";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import Loading from "./Loading.js";

//import WithMindExpressionScript1 from "./WithMindExpressionScript1.js";


// Parent component
const SmileTest = () => {
  const [selectedItems, setSelectedItems] = useState([]);
  const [allSelectedItems, setAllSelectedItems] = useState({});
  const [fileUploaded, setFileUploaded] = useState(false); 
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
 
  const [completionPercentage, setCompletionPercentage] = useState(0);
 
  const location = useLocation();
  const {
    utmSource,
    utmMedium,
    utmCampaign,
    gadSource,
    gclid,
    utmTerm,
    name,
    phoneNumber,
    otp,
    city,
    formId,
    form_type,
    corporate,
    endpoint,
  } = location.state;

useEffect(() => {

  const scrollToTop = () => {
    setTimeout(() => {
      window.scrollTo(0, 0);
    }, 100);
  };

  scrollToTop();
}, []);

  useEffect(() => {
    
    const totalItems = 6; 
    const selectedItemsCount = selectedItems.length;
    const basePercentage = Math.round((selectedItemsCount / totalItems) * 100);
    const newCompletionPercentage = basePercentage ;
   
    setCompletionPercentage(Math.min(newCompletionPercentage, 100));
  }, [selectedItems]);
  
  const sectionRefs = {
      sec1: useRef(null),
      sec2: useRef(null),
      sec3: useRef(null),
      sec4: useRef(null),
      sec5: useRef(null),
      sec6: useRef(null),
      sec7: useRef(null),
    };
  
    const scrollToSection = (sectionId) => {
      // const sectionRef = sectionRefs[sectionId];
      console.log(sectionId);
      if (sectionId?.current) {
        sectionId.current.scrollIntoView({ behavior: "smooth" ,block:"center"});
      } else {
        console.error(`Invalid sectionId: ${sectionId}`);
      }
    };

    const handleItemClick = (itemId, sectionId, itemText) => {
      const nextSectionMap = {
        sec1: sectionRefs.sec2,
        sec2: sectionRefs.sec3,
        sec3: sectionRefs.sec4,
        sec4: sectionRefs.sec5,
        sec5: sectionRefs.sec6,
        sec6: sectionRefs.sec7,
      };
    
      const sectionItems = {
        sec1: ["mild", "moderate", "severe", "no-crowding"],
        sec2: ["milds", "moderates", "severes", "no-crowdings"],
        sec3: ["underbite", "overbite", "crossbite", "no-issues"],
        sec4: ["braces", "root-canal", "aligners", "implants", "whitening", "none"],
        sec5: ["self-esteem", "misaligned", "improving", "straighten", "others"],
        sec6: ["below-13", "14-20", "21-30", "above-30"],
      };
    
      setSelectedItems((prevSelectedItems) => {
        const updatedSelectedItems = prevSelectedItems.filter(
          (item) => !sectionItems[sectionId]?.includes(item)
        );
        return [...updatedSelectedItems, itemId];
      });
    
      setAllSelectedItems((prevAllSelectedItems) => ({
        ...prevAllSelectedItems,
        [sectionId]: { id: itemId, text: itemText },
      }));
    
      const nextSectionId = nextSectionMap[sectionId];
      if (nextSectionId) {
        scrollToSection(nextSectionId);
      }
    };
  
    const handleFileChange = () => {
      setFileUploaded(true);
    };
  
    const handleFinishButtonClick = async () => {
      // Use allSelectedItems directly as selections since it's already an object
      const selections = allSelectedItems;
    
      // Validate that all required sections have selections
      const requiredSections = ["sec1", "sec2", "sec3", "sec4", "sec5", "sec6"];
      const missingSections = requiredSections.filter(
        (section) => !selections[section]
      );
    
      if (missingSections.length > 0) {
        alert("Please complete all sections before submitting.");
        scrollToSection(sectionRefs[missingSections[0]]);
        return;
      }
    
      setLoading(true);
      const uploadedFile = document.getElementById("selfie_img").files[0];
      const formData = new FormData();
    
      // Populate form data with survey responses, using fallback values
      formData.append(
        "survey_how_teeth_crowding",
        selections.sec1?.text || ""
      );
      formData.append(
        "survey_how_teeth_spacing",
        selections.sec2?.text || ""
      );
      formData.append("survey_how_bite", selections.sec3?.text || "");
      formData.append(
        "survey_procedure_before",
        selections.sec4?.text || ""
      );
      formData.append("survey_reason", selections.sec5?.text || "");
      formData.append("survey_age", selections.sec6?.text || "");
      if (uploadedFile) {
        formData.append("image", uploadedFile);
      }
    
      // Append UTM and user data with fallbacks
      formData.append("utm_campaign", utmCampaign || "");
      formData.append("utm_medium", utmMedium || "");
      formData.append("utm_source", utmSource || "");
      formData.append("gad_source", gadSource || "");
      formData.append("gclid", gclid || "");
      formData.append("utm_term", utmTerm || "");
      formData.append("verify_user", otp || "");
      formData.append("name", name || "");
      formData.append("mobile", phoneNumber || "");
      formData.append("city", city || "");
      formData.append("form_type", form_type || "");
      formData.append("corrpoate", corporate || "");
      formData.append("form_id", formId || "");
      let endPointValue = 'addCampaignBooking';
      if(endpoint === "dynamic_campaign_table"){
       endPointValue = 'addCampaignBookingDynamic';
      }
    
      try {
        const surveyReport = await axios.post(
          `${process.env.REACT_APP_API_URL}${endPointValue}`,
          formData,
          {
            headers: {
              "Content-Type": "multipart/form-data",
            },
          }
        );
    
        if (surveyReport.status === 201) {
          setTimeout(() => {
            setLoading(false);
            navigate("/thank-you");
          }, 1000);
        } else {
          throw new Error("Survey submission failed");
        }
      } catch (error) {
        console.error("Error uploading file:", error);
        setTimeout(() => {
          setLoading(false);
          navigate("/thank-you");
        }, 1000);
      }
    };
 
  return (
    <>
      <HeaderLanding />
      {loading ? (
        <Loading />
      ) : (
        <>
          <div className="smiletest">
           
            <div id="topnavpos"></div>
            <section id="topNav" className="topnav2">
              <div className="mb_ttl" id="mb_ttl"></div>
              <div className="container">
                <div className="bar">
                  <div
                    className="bar_val"
                    style={{ width: `${completionPercentage}%` }}
                  ></div>
                </div>
                <div
                  className={`lbl ${
                    completionPercentage === 100 ? "active" : ""
                  }`}
                >{`${completionPercentage}%`}</div>
              </div>
            </section>

            <section ref={sectionRefs.sec1} id="sec1" className="section sec1">
              <div className="container">
                <div className="title center">
                  <h1>
                    How's your <span>teeth crowding?</span>
                  </h1>
                  <div className="tx">
                    Teeth crowding is when there is insufficient space in the
                    mouth, teeth overlap each other and become misaligned.
                  </div>
                </div>
                <div className="bx">
                  <div
                    className={`dv ${
                      selectedItems.includes("mild") ? "active" : ""
                    }`}
                    onClick={() => handleItemClick("mild", "sec1", "Mild")}
                  >
                    <div>
                      <div className="img_cnt">
                        <img
                          className="pc"
                          src="images/mild-crowding.svg"
                          alt="mild-crowding-img"
                        />
                        <img
                          className="pc"
                          src="images/mild-crowding-1.svg"
                          alt="mild-crowding-1-img"
                        />
                        <img src="images/placeholder.png" alt="placeholder-img" />
                      </div>
                      <p>Mild</p>
                    </div>
                  </div>
                  <div
                    className={`dv ${
                      selectedItems.includes("moderate") ? "active" : ""
                    }`}
                    onClick={() =>
                      handleItemClick("moderate", "sec1", "Moderate")
                    }
                  >
                    <div>
                      <div className="img_cnt">
                        <img
                          className="pc"
                          src="images/moderate-crowding.svg"
                          alt="moderate-crowding-img"
                        />
                        <img
                          className="pc"
                          src="images/moderate-crowding-1.svg"
                          alt="moderate-crowding-1-img"
                        />
                        <img src="images/placeholder.png" alt="placeholder-img" />
                      </div>
                      <p>Moderate</p>
                    </div>
                  </div>
                  <div
                    className={`dv ${
                      selectedItems.includes("severe") ? "active" : ""
                    }`}
                    onClick={() => handleItemClick("severe", "sec1", "Severe")}
                  >
                    <div>
                      <div className="img_cnt">
                        <img
                          className="pc"
                          src="images/crooked-teeth.svg"
                          alt="crooked-teeth-img"
                        />
                        <img
                          className="pc"
                          src="images/crooked-teeth-1.svg"
                          alt="crooked-teeth-1-img"
                        />
                        <img src="images/placeholder.png" alt="placeholder-img" />
                      </div>
                      <p>Severe</p>
                    </div>
                  </div>
                  <div
                    className={`dv ${
                      selectedItems.includes("no-crowding") ? "active" : ""
                    }`}
                    onClick={() =>
                      handleItemClick(
                        "no-crowding",
                        "sec1",
                        "I have no teeth crowding"
                      )
                    }
                  >
                    <div>
                      <p>I have no teeth crowding</p>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            <section  ref={sectionRefs.sec2} id="sec2" className="section sec1">
              <div className="container">
                <div className="title center">
                  <h2>
                    How's your <span>teeth spacing?</span>
                  </h2>
                  <div className="tx">
                    Teeth spacing is when there are visible spaces between your
                    teeth.
                  </div>
                </div>
                <div className="bx">
                  <div
                    className={`dv ${
                      selectedItems.includes("milds") ? "active" : ""
                    }`}
                    onClick={() => handleItemClick("milds", "sec2", "Mild")}
                  >
                    <div>
                      <div className="img_cnt">
                        <img
                          className="pc"
                          src="images/gaps-mild.svg"
                          alt="gaps-mild-img"
                        />
                        <img
                          className="pc"
                          src="images/gaps-mild-1.svg"
                          alt="gaps-mild-1-img"
                        />
                        <img src="images/placeholder.png" alt="placeholder-img" />
                      </div>
                      <p>Mild</p>
                    </div>
                  </div>
                  <div
                    className={`dv ${
                      selectedItems.includes("moderates") ? "active" : ""
                    }`}
                    onClick={() =>
                      handleItemClick("moderates", "sec2", "Moderate")
                    }
                  >
                    <div>
                      <div className="img_cnt">
                        <img
                          className="pc"
                          src="images/gaps-moderate.svg"
                          alt="gaps-moderate-img"
                        />
                        <img
                          className="pc"
                          src="images/gaps-moderate-1.svg"
                          alt="gaps-moderate-1-img"
                        />
                        <img src="images/placeholder.png" alt="placeholder-img" />
                      </div>
                      <p>Moderate</p>
                    </div>
                  </div>
                  <div
                    className={`dv ${
                      selectedItems.includes("severes") ? "active" : ""
                    }`}
                    onClick={() => handleItemClick("severes", "sec2", "Severe")}
                  >
                    <div>
                      <div className="img_cnt">
                        <img
                          className="pc"
                          src="images/gaps-severe.svg"
                          alt="gaps-severe-img"
                        />
                        <img
                          className="pc"
                          src="images/gaps-severe-1.svg"
                          alt="gaps-severe-1-img"
                        />
                        <img src="images/placeholder.png" alt="placeholder-img" />
                      </div>
                      <p>Severe</p>
                    </div>
                  </div>
                  <div
                    className={`dv ${
                      selectedItems.includes("no-crowdings") ? "active" : ""
                    }`}
                    onClick={() =>
                      handleItemClick(
                        "no-crowdings",
                        "sec2",
                        "I have no teeth gaps"
                      )
                    }
                  >
                    <div>
                      <p>I have no teeth gaps</p>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            <section ref={sectionRefs.sec3} id="sec3" className="section sec1">
              <div className="container">
                <div className="title center">
                  <h2>
                    How's your <span>bite?</span>
                  </h2>
                  <div className="tx opt1">
                    <div className="dv">
                      <b>Under Bite</b> - When the lower front teeth protrude
                      beyond the upper front teeth when the jaw is closed.
                    </div>
                    <div className="dv">
                      <b>Over Bite</b> - When the upper front teeth overlap over
                      the lower front teeth when the jaw is closed.
                    </div>
                    <div className="dv">
                      <b>Crossbite</b> - When one or more of your teeth don't
                      line up properly with your mouth closed.
                    </div>
                  </div>
                </div>
                <div className="bx">
                  <div
                    className={`dv ${
                      selectedItems.includes("underbite") ? "active" : ""
                    }`}
                    onClick={() =>
                      handleItemClick("underbite", "sec3", "Underbite")
                    }
                  >
                    <div>
                      <div className="img_cnt">
                        <img
                          className="pc"
                          src="images/underbite.svg"
                          alt="underbite-img"
                        />
                        <img
                          className="pc"
                          src="images/underbite-1.svg"
                          alt="underbite-1-img"
                        />
                        <img src="images/placeholder.png" alt="placeholder-img" />
                      </div>
                      <p>Underbite</p>
                    </div>
                  </div>
                  <div
                    className={`dv ${
                      selectedItems.includes("overbite") ? "active" : ""
                    }`}
                    onClick={() =>
                      handleItemClick("overbite", "sec3", "Overbite")
                    }
                  >
                    <div>
                      <div className="img_cnt">
                        <img
                          className="pc"
                          src="images/overbite.svg"
                          alt="overbite-img"
                        />
                        <img
                          className="pc"
                          src="images/overbite-1.svg"
                          alt="overbite-1-img"
                        />
                        <img src="images/placeholder.png" alt="placeholder-img" />
                      </div>
                      <p>Overbite</p>
                    </div>
                  </div>
                  <div
                    className={`dv ${
                      selectedItems.includes("crossbite") ? "active" : ""
                    }`}
                    onClick={() =>
                      handleItemClick("crossbite", "sec3", "Crossbite")
                    }
                  >
                    <div>
                      <div className="img_cnt">
                        <img
                          className="pc"
                          src="images/crossbite.svg"
                          alt="crossbite-img"
                        />
                        <img
                          className="pc"
                          src="images/crossbite-1.svg"
                          alt="crossbite-1-img"
                        />
                        <img src="images/placeholder.png" alt="placeholder-img" />
                      </div>
                      <p>Crossbite</p>
                    </div>
                  </div>
                  <div
                    className={`dv ${
                      selectedItems.includes("no-issues") ? "active" : ""
                    }`}
                    onClick={() =>
                      handleItemClick(
                        "no-issues",
                        "sec3",
                        "I have no bite issues"
                      )
                    }
                  >
                    <div>
                      <p>I have no bite issues</p>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            <section ref={sectionRefs.sec4} id="sec4" className="section sec1">
              <div className="container">
                <div className="title center">
                  <h2>
                    Have you gone through any of these <span>procedures</span>{" "}
                    before?
                  </h2>
                </div>
                <div className="bx opt1">
                  <div
                    className={`dv ${
                      selectedItems.includes("braces") ? "active" : ""
                    }`}
                    onClick={() => handleItemClick("braces", "sec4", "Braces")}
                  >
                    <div>
                      <div className="img_cnt">
                        <img src="images/Braces.svg" alt="braces-img" />
                      </div>
                      <p>Braces</p>
                    </div>
                  </div>
                  <div
                    className={`dv ${
                      selectedItems.includes("root-canal") ? "active" : ""
                    }`}
                    onClick={() =>
                      handleItemClick("root-canal", "sec4", "Root Canal")
                    }
                  >
                    <div>
                      <div className="img_cnt">
                        <img src="images/Root_canal.svg" alt="root-canal-img" />
                      </div>
                      <p>Root Canal</p>
                    </div>
                  </div>
                  <div
                    className={`dv ${
                      selectedItems.includes("aligners") ? "active" : ""
                    }`}
                    onClick={() =>
                      handleItemClick("aligners", "sec4", "Aligners")
                    }
                  >
                    <div>
                      <div className="img_cnt">
                        <img src="images/Aligners.svg" alt="aligners-img" />
                      </div>
                      <p>Aligners</p>
                    </div>
                  </div>
                  <div
                    className={`dv ${
                      selectedItems.includes("implants") ? "active" : ""
                    }`}
                    onClick={() =>
                      handleItemClick("implants", "sec4", "Implants")
                    }
                  >
                    <div>
                      <div className="img_cnt">
                        <img src="images/Implants.svg" alt="implants-img" />
                      </div>
                      <p>Implants</p>
                    </div>
                  </div>
                  <div
                    className={`dv ${
                      selectedItems.includes("whitening") ? "active" : ""
                    }`}
                    onClick={() =>
                      handleItemClick("whitening", "sec4", "Whitening")
                    }
                  >
                    <div>
                      <div className="img_cnt">
                        <img src="images/Whitening.svg" alt="whitening-img" />
                      </div>
                      <p>Whitening</p>
                    </div>
                  </div>
                  <div
                    className={`dv ${
                      selectedItems.includes("none") ? "active" : ""
                    }`}
                    onClick={() => handleItemClick("none", "sec4", "none")}
                  >
                    <div>
                      <p>None</p>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            <section ref={sectionRefs.sec5} id="sec5" className="section sec1">
              <div className="container">
                <div className="title center">
                  <h2>
                    What is your <span>primary reason</span> for considering
                    aligners?
                  </h2>
                </div>
                <div className="bx opt2">
                  <div
                    className={`dv ${
                      selectedItems.includes("self-esteem") ? "active" : ""
                    }`}
                    onClick={() =>
                      handleItemClick(
                        "self-esteem",
                        "sec5",
                        "Boosting confidence and self-esteem"
                      )
                    }
                  >
                    Boosting confidence and self-esteem
                  </div>
                  <div
                    className={`dv ${
                      selectedItems.includes("misaligned") ? "active" : ""
                    }`}
                    onClick={() =>
                      handleItemClick(
                        "misaligned",
                        "sec5",
                        "Correcting misaligned teeth for improved oral health and better facial beauty."
                      )
                    }
                  >
                    Correcting misaligned teeth for improved oral health and
                    better facial beauty.
                  </div>
                  <div
                    className={`dv ${
                      selectedItems.includes("improving") ? "active" : ""
                    }`}
                    onClick={() =>
                      handleItemClick(
                        "improving",
                        "sec5",
                        "Improving speech clarity and pronunciation"
                      )
                    }
                  >
                    Improving speech clarity and pronunciation
                  </div>
                  <div
                    className={`dv ${
                      selectedItems.includes("straighten") ? "active" : ""
                    }`}
                    onClick={() =>
                      handleItemClick(
                        "straighten",
                        "sec5",
                        "Straighten teeth without being visible"
                      )
                    }
                  >
                    Straighten teeth without being visible
                  </div>
                  <div
                    className={`dv ${
                      selectedItems.includes("others") ? "active" : ""
                    }`}
                    onClick={() => handleItemClick("others", "sec5", "Others")}
                  >
                    Others
                  </div>
                </div>
              </div>
            </section>

            <section ref={sectionRefs.sec6} id="sec6" className="section sec1">
              <div className="container">
                <div className="title center">
                  <h2>
                    How <span>old</span> are you?
                  </h2>
                </div>
                <div className="bx opt3">
                  <div
                    className={`dv ${
                      selectedItems.includes("below-13") ? "active" : ""
                    }`}
                    onClick={() =>
                      handleItemClick("below-13", "sec6", "Below 13")
                    }
                  >
                    Below 13
                  </div>
                  <div
                    className={`dv ${
                      selectedItems.includes("14-20") ? "active" : ""
                    }`}
                    onClick={() => handleItemClick("14-20", "sec6", "14-20")}
                  >
                    14-20
                  </div>
                  <div
                    className={`dv ${
                      selectedItems.includes("21-30") ? "active" : ""
                    }`}
                    onClick={() => handleItemClick("21-30", "sec6", "21-30")}
                  >
                    21-30
                  </div>
                  <div
                    className={`dv ${
                      selectedItems.includes("above-30") ? "active" : ""
                    }`}
                    onClick={() =>
                      handleItemClick("above-30", "sec6", "Above 30")
                    }
                  >
                    Above 30
                  </div>
                </div>
              </div>
            </section>

            <section ref={sectionRefs.sec7} id="sec7" className="section sec1">
              <div className="container">
                <div className="title center">
                  <h2>
                    Upload a <span>selfie or a smiling picture</span> for better
                    assessment
                  </h2>
                  <div className="tx">Choose one or more photos (optional)</div>
                </div>
                <label className="selfie-img-label" for="selfie_img">
                  <span>{fileUploaded ? "File uploaded" : "Choose file"}</span>
                  <input
                    type="file"
                    name="selfie[]"
                    multiple="true"
                    id="selfie_img"
                    onChange={handleFileChange}
                    accept="image/*"
                  />
                </label>
                <button className="btn_1" onClick={handleFinishButtonClick}>
                  Finish
                </button>
              </div>
            </section>
          </div>
        </>
      )}

      {/* <FooterLanding /> */}
    </>
  );
};


export default SmileTest;



//export default WithMindExpressionScript1(SmileTest);
