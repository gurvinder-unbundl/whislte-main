import React, { useEffect, useState, useRef, useCallback } from 'react';
import axios from "axios";
import { useLocation } from 'react-router-dom';

function FaqDoctor({ faqCategoryId, sectionId, id }) {
    const [loading, setLoading] = useState(true);
    const [faqData, setFaqData] = useState([]);
    const [activeAccordion, setActiveAccordion] = useState({});
    const containerRefs = useRef({});
    const location = useLocation();
    const baseUrl = location.pathname.split('/').pop();

    const fetchData = useCallback(async () => {
        try {
            setLoading(true);
            const faqDataResponse = await axios.get(`${process.env.REACT_APP_API_URL}faqByCatgeory/${faqCategoryId}`);
            let faqDataList = faqDataResponse?.data?.data;
            if (faqCategoryId === 4 && id) {
                faqDataList = faqDataList.filter(faq => faq?.treatment_id === id);
            }
            setFaqData(faqDataList);
        } catch (error) {
            console.error('Error fetching data:', error);
        } finally {
            setLoading(false);
        }
    }, [faqCategoryId]);

    useEffect(() => {
        fetchData();
    }, [fetchData]);

    useEffect(() => {
        if (baseUrl === 'faqs') {
            // document.getElementById('sec9').classList.add('custom-style-for-faq-section');
        }
    }, [baseUrl]);

    const toggleAccordion = (containerId) => {
        setActiveAccordion(prevState => ({
            ...prevState,
            [containerId]: !prevState[containerId]
        }));
    };

    return (
        <>
                {faqData && faqData.length > 0 ? (
            <section id={sectionId} className="section sec9">
                <div className="container">
                    <div className="title">
                        <h1><span>Frequently asked Questions</span></h1>
                    </div>
                    <div className="ct">
                        {faqData.map((faq, index) => {
                            const toggleId = `toggle-${index + 1}`;
                            return (
                                <div className="acc" key={toggleId}>
                                    <div className={`acc_btn js-toggle ${activeAccordion[toggleId] ? 'active' : ''}`} data-container={toggleId} onClick={() => toggleAccordion(toggleId)}>
                                        {faq.question}
                                    </div>
                                    <div ref={ref => containerRefs.current[toggleId] = ref} className={`acc_tx toggle-container ${activeAccordion[toggleId] ? 'active' : ''}`} id={toggleId}>
                                        <div className="t1">{faq.answer}</div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </section>
        ) : (<></>)}
        </>

    )
}

export default FaqDoctor;
