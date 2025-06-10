import React, { useEffect, useState, useRef, useCallback } from "react";
import axios from "axios";
import { useLocation } from "react-router-dom";
import Schema from "./Schema/Schema";
import { faqSchema } from "./Schema/Schemas";

function Faq({ faqCategoryId, sectionId, id, dynamicFaqs }) {
  const [loading, setLoading] = useState(true);
  const [faqData, setFaqData] = useState([]);
  const [cms, setCms] = useState([]);
  const [activeAccordion, setActiveAccordion] = useState({});
  const containerRefs = useRef({});
  const location = useLocation();
  const baseUrl = location.pathname.split("/").pop();

  const updateFaq = () => {
    let faqs = [...faqData];
    if (faqs.length < 2) return;

    if (dynamicFaqs?.[0]?.question && dynamicFaqs?.[0]?.answer) {
      faqs[0].question = dynamicFaqs[0].question;
      faqs[0].answer = dynamicFaqs[0].answer;
    }
    if (dynamicFaqs?.[1]?.question && dynamicFaqs?.[1]?.answer) {
      faqs[1].question = dynamicFaqs[1].question;
      faqs[1].answer = dynamicFaqs[1].answer;
    }
    setFaqData(faqs);
  };

  useEffect(() => {
    updateFaq();
  }, [dynamicFaqs]);
  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const [cmsResponse] = await Promise.all([
          axios.get(`${process.env.REACT_APP_API_URL}cms`),
        ]);
        const cmsData = cmsResponse.data.data.filter(
          (item) => item.slug === "faqs"
        );
        setCms(cmsData);
      } catch (error) {
        console.error("Error fetching data:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const fetchData = useCallback(async () => {
    try {
      setLoading(true);
      const faqDataResponse = await axios.get(
        `${process.env.REACT_APP_API_URL}faqByCatgeory/${faqCategoryId}`
      );
      let faqDataList = faqDataResponse?.data?.data;
      if (faqCategoryId === 4 && id) {
        faqDataList = faqDataList.filter((faq) => faq?.treatment_id === id);
      }
      if (dynamicFaqs?.[0]?.question && dynamicFaqs?.[0]?.answer) {
        faqDataList[0].question = dynamicFaqs[0].question;
        faqDataList[0].answer = dynamicFaqs[0].answer;
      }
      if (dynamicFaqs?.[1]?.question && dynamicFaqs?.[1]?.answer) {
        faqDataList[1].question = dynamicFaqs[1].question;
        faqDataList[1].answer = dynamicFaqs[1].answer;
      }
      setFaqData(faqDataList);
    } catch (error) {
      console.error("Error fetching data:", error);
    } finally {
      setLoading(false);
    }
  }, [faqCategoryId]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  useEffect(() => {
    if (baseUrl === "faqs") {
      // document.getElementById('sec9').classList.add('custom-style-for-faq-section');
    }
  }, [baseUrl]);

  const toggleAccordion = (containerId) => {
    setActiveAccordion((prevState) => ({
      ...prevState,
      [containerId]: !prevState[containerId],
    }));
  };

  return (
    <>
      <Schema schemaData={faqSchema} />

      {faqData && faqData.length > 0 ? (
        <section id={sectionId} className="section sec9">
          <div className="container">
            <div className="title">
              <h2>
                Got questions? <span>We’ve got answers</span>
              </h2>
            </div>
            <div className="ct">
              {faqData.map((faq, index) => {
                const toggleId = `toggle-${index + 1}`;
                return (
                  <div className="acc" key={toggleId}>
                    <div
                      className={`acc_btn js-toggle ${
                        activeAccordion[toggleId] ? "active" : ""
                      }`}
                      data-container={toggleId}
                      onClick={() => toggleAccordion(toggleId)}
                    >
                      {faq.question}
                    </div>
                    <div
                      ref={(ref) => (containerRefs.current[toggleId] = ref)}
                      className={`acc_tx toggle-container ${
                        activeAccordion[toggleId] ? "active" : ""
                      }`}
                      id={toggleId}
                    >
                      <div className="t1">{faq.answer}</div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      ) : (
        <></>
      )}
    </>
  );
}

export default Faq;
