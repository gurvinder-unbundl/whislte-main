import React, { useEffect, useState, useRef } from 'react';
import Header from "./layouts/Header";
import Footer from "./layouts/Footer";
import Loading from "./Loading";
import axios from "axios";
import useDocumentMeta from './useDocumentMeta';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Link } from 'react-router-dom';
import { useParams } from 'react-router-dom';
import { useLocation } from 'react-router-dom';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/effect-fade';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import 'swiper/css/autoplay';

// import required modules

import Faq from './Faq'; // Import the Popup component


const TreatmentPage = () => {
    const [loading, setLoading] = useState(false);
    const [activeTab, setActiveTab] = useState('1');
    const { treatment_slug } = useParams();
    const [treatmentDetails, setTreatmentDetails] = useState(null);
    const [activesTab, setActivesTab] = useState(false);

    const topNavRef = useRef(null);





    useEffect(() => {
        const fetchTreatmentDetails = async () => {
            try {
                setLoading(true);
                const response = await axios.get(`${process.env.REACT_APP_API_URL}treatmentDetails/${treatment_slug}`);
                setTreatmentDetails(response.data);
                console.log('line 43',response.data.data.section1_title);
               
            } catch (error) {
                console.error('Error fetching treatment details: ', error);
            } finally {
                setLoading(false);
            }
        };
        fetchTreatmentDetails();
    }, [treatment_slug]);

    
        

    // Section tab start here
    useEffect(() => {
        const handleScroll = () => {
            const topNav = topNavRef.current;
            const headerHeight = 70;

            if (topNav) {
                const topNavH = topNav.offsetHeight;
                const topNavPos = document.getElementById('topnavpos');
                const topNavPosY = topNavPos.offsetTop;
                const yScroll = window.scrollY;

                if (yScroll > (topNavPosY - headerHeight)) {
                    topNav.classList.add('scroll');
                    topNavPos.style.height = `${topNavH}px`;
                    if (window.innerWidth <= 1200) {
                        topNav.style.display = "block";
                    }
                } else {
                    topNav.classList.remove('scroll');
                    topNavPos.style.height = '0px';
                    if (window.innerWidth <= 1200) {
                        topNav.style.display = "none";
                    }
                }

                for (let i = 0; i < topNav.children[1].childElementCount; i++) {
                    scrollFunc(i);
                }
            }
        };

        window.addEventListener('scroll', handleScroll);

        return () => {
            window.removeEventListener('scroll', handleScroll);
        };
    }, []);

   
    const scrollFunc = (prmNum) => {
        const topNav = topNavRef.current;
        const headerHeight = 70;
        const yScroll = window.scrollY;
        const topNavH = topNav.offsetHeight;
        const staticOffset = headerHeight + topNavH;
        const secElem = document.getElementById(`sec${prmNum + 1}`);
    
        if (secElem) {
            if (yScroll > (secElem.offsetTop - staticOffset)) {
                for (let i = 0; i < topNav.children[1].childElementCount; i++) {
                    topNav.children[1].children[i].classList.remove('active');
                }
                topNav.children[1].children[prmNum].classList.add('active');
                topNav.children[0].innerHTML = topNav.children[1].children[prmNum].innerHTML;
            }
        }
    };


    const handleTabClick = (tabId) => {
        setActiveTab(tabId);
        setActivesTab(false);
        // Scroll to the corresponding section if needed
        const section = document.getElementById(`sec${tabId}`);
        if (section) {
            section.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    };


    const toggleContainer = (containerId) => {
        const container = document.getElementById(containerId);
        if (container) {
            const allContainers = document.querySelectorAll('.toggle-container');
            allContainers.forEach((item) => {
                if (item.id !== containerId) {
                    item.classList.remove('active');
                }
            });
            container.classList.toggle('active');
    
           
            const accordionIcon = container.previousElementSibling;
            if (accordionIcon) {
                accordionIcon.classList.toggle('active');
            }
    
            
            const otherContainers = document.querySelectorAll('.toggle-container:not(#' + containerId + ')');
            otherContainers.forEach((item) => {
                item.classList.remove('active');
                const otherAccordionIcon = item.previousElementSibling;
                if (otherAccordionIcon) {
                    otherAccordionIcon.classList.remove('active');
                }
            });
        }
    };
    
    
    const handleMenuToggle = () => {
        setActivesTab(prevActiveTab => !prevActiveTab);
        // setActiveClick(true);
    };

    // useEffect(() => {
    //     const handleResize = () => {
    //         const mbTtlElement = document.getElementById('mb_ttl');
    //         if (mbTtlElement) {
    //             if (window.innerWidth <= 1200) {
    //                 mbTtlElement.addEventListener('click', handleMenuToggle);
    //             } else {
    //                 mbTtlElement.removeEventListener('click', handleMenuToggle);
    //             }
    //         }
    //     };
    
    //     // Call handleResize initially
    //     handleResize();
    
    //     // Add event listener for resize
    //     window.addEventListener('resize', handleResize);
    
    //     // Clean up function to remove event listener on unmount
    //     return () => {
    //         window.removeEventListener('resize', handleResize);
    //         const mbTtlElement = document.getElementById('mb_ttl');
    //         if (mbTtlElement) {
    //             mbTtlElement.removeEventListener('click', handleMenuToggle);
    //         }
    //     };
    // }, []);
   
    return (
        <>
            <Header />


            {loading ? <Loading /> :
                <div className="pgProduct pgOpen">

                    <section className="topbanner">
                        <div className="pc"><img src="/images/aligner_banner.jpg" alt='img'/></div>
                        <div className="container">
                            <div className="tx">{treatmentDetails?.data?.short_desc}</div>

                        </div>
                    </section>

                    <div id="topnavpos"></div>
                    <section id="topNav" className="topnav" ref={topNavRef}>

                        <div className={`mb_ttl ${activesTab ? 'active' : ''}`}  onClick={handleMenuToggle} id="mb_ttl">What is Open Bite</div>
                        <div className= {`container ${activesTab ? 'active' : ''}`}>

                            <div rel="1" className={`lk ${activeTab === '1' ? 'active' : ''}`} onClick={() => handleTabClick('1')}>{treatmentDetails?.data.section1_title}</div>
                            <div rel="2" className={`lk ${activeTab === '2' ? 'active' : ''}`} onClick={() => handleTabClick('2')}>{treatmentDetails?.data.section2_title}</div>
                            <div rel="3" className={`lk ${activeTab === '3' ? 'active' : ''}`} onClick={() => handleTabClick('3')}>{treatmentDetails?.data.section3_title}</div>
                            <div rel="4" className={`lk ${activeTab === '4' ? 'active' : ''}`} onClick={() => handleTabClick('4')}>{treatmentDetails?.data.section4_title}</div>
                            <div rel="5" className={`lk ${activeTab === '5' ? 'active' : ''}`} onClick={() => handleTabClick('5')}>Before & After</div>
                            <div rel="6" className={`lk ${activeTab === '6' ? 'active' : ''}`} onClick={() => handleTabClick('6')}>FAQs</div>
                        </div>
                    </section>

                    <section className="breadcrumbs" id="sec1">
                        <div className="container clearfix">
                            <div className="dv"><Link>Home</Link></div>
                            <div className="dv">Treatments</div>
                            <div className="dv">{treatmentDetails?.data?.treatment_name}</div>
                        </div>
                    </section>

                    {treatmentDetails && Object.keys(treatmentDetails.data).map((key, index) => {
                        if (key.startsWith('section') && key.endsWith('_details')) {
                            if (key === "section2_details") {
                                return (
                                
                                    <section id="sec2" class="section sec14">
                                    <div class="container">
                                        <div class="pc_tx rev">
                                            <div class="pc_tx_l">
                                                <div key={index} dangerouslySetInnerHTML={{ __html: treatmentDetails.data[key] }} ></div>
                                                <div class="ct">
                                                        { treatmentDetails.data.treatments_impact.map((impact, index) => (
                                                            <div key={index} className="acc">
                                                                <div className="acc_btn js-toggle" data-container={`set-${impact.id}`} onClick={() => toggleContainer(`set-${impact.id}`)}>{impact.impact_title}</div>
                                                                <div className="acc_tx toggle-container" id={`set-${impact.id}`}>
                                                                    <div className="t1">{impact.impact_detail}</div>
                                                                </div>
                                                            </div>
                                                        ))}
                                                </div>
                                            </div>
                                            <div class="pc_tx_r">
                                                <div><img src="/images/ob_pic2.jpg"/></div>
                                            </div>
                                        </div>
                                    </div>
                                </section>  
                               
                                );
                            } else {
                                return (
                                    <div key={index} dangerouslySetInnerHTML={{ __html: treatmentDetails.data[key] }} />
                                );
                            }
                        }
                        return null;
                    })}
       

                    <section id="sec5" className="section sec7">
                        <div className="container">
                            <div className="title">
                                <h2>Before, <span>Meet After</span></h2>
                                <h3>See stunning smile transformations</h3>
                            </div>
                            <div className="owl-carousel owl-theme">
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
                                        slidesPerView: 1.5,
                                        spaceBetween: 20,
                                    },
                                    980: {
                                        slidesPerView: 2,
                                        spaceBetween: 40,
                                    },
                                }}
                                className="mySwiper">
                                <SwiperSlide>
                                    <div className="item">
                                        <div className="t1">Pellentesque sagittis purus</div>
                                        <div className="pc pc1">
                                            <img src="/images/pro_pic1.jpg" />
                                            <div className="lbl">Before</div>
                                        </div>
                                        <div className="pc pc2">
                                            <img src="/images/pro_pic1.jpg" />
                                            <div className="lbl">After</div>
                                        </div>
                                        <div className="t2">Nulla at mauris in magna aliquet fermentum eget rutrum nunc.</div>
                                    </div>
                                </SwiperSlide>

                                <SwiperSlide>

                                    <div className="item">
                                        <div className="t1">Cras non quam mattis</div>
                                        <div className="pc pc1">
                                            <img src="/images/pro_pic2.jpg" />
                                            <div className="lbl">Before</div>
                                        </div>
                                        <div className="pc pc2">
                                            <img src="/images/pro_pic2.jpg" />
                                            <div className="lbl">After</div>
                                        </div>
                                        <div className="t2">Phasellus fermentum ligula non ex imperdiet bibendum.</div>
                                    </div>
                                </SwiperSlide>

                                <SwiperSlide>
                                    <div className="item">
                                        <div className="t1">Pellentesque sagittis purus</div>
                                        <div className="pc pc1">
                                            <img src="/images/pro_pic10.jpg" />
                                            <div className="lbl">Before</div>
                                        </div>
                                        <div className="pc pc2">
                                            <img src="/images/pro_pic10.jpg" />
                                            <div className="lbl">After</div>
                                        </div>
                                        <div className="t2">Nulla at mauris in magna aliquet fermentum eget rutrum nunc.</div>
                                    </div>
                                </SwiperSlide>

                                <SwiperSlide>

                                    <div className="item">
                                        <div className="t1">Cras non quam mattis</div>
                                        <div className="pc pc1">
                                            <img src="/images/pro_pic9.jpg" />
                                            <div className="lbl">Before</div>
                                        </div>
                                        <div className="pc pc2">
                                            <img src="/images/pro_pic9.jpg" />
                                            <div className="lbl">After</div>
                                        </div>
                                        <div className="t2">Phasellus fermentum ligula non ex imperdiet bibendum.</div>
                                    </div>
                                </SwiperSlide>

                            </Swiper>
                            </div>
                        </div>
                    </section>


                    <Faq faqCategoryId={2} sectionId="sec6" />

                </div>
            }
            <Footer />
        </>

    )
}
export default TreatmentPage;