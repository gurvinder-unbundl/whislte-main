
import React, { useEffect, useState } from 'react';
import Header from "../layouts/Header.js";
import Footer from "../layouts/Footer.js";
import Loading from "../Loading.js";
import axios from "axios";
import useDocumentMeta from '../useDocumentMeta.js';
import { Link, useParams } from 'react-router-dom'
import PageNotFound from "../PageNotFound.js";
import BookingPopup from '../BookingPopup.js'; // Import the Popup component
import { useConfig } from '../ConfigContext.js';
import moment from 'moment';
import MetaTags from "../MetaTags.js";


// import required modules
const LocationMduDoctorProfile = () => {
    const { slug } = useParams(); // Access the id parameter from the URL
    const [loading, setLoading] = useState(true);
    const [doctorData, setDoctorData] = useState(null);
    const [isOpen, setIsOpen] = useState(false);
    const [blogData, setBlogData] = useState([]);
    const configData = useConfig();

    useEffect(() => {
        fetchData();
    }, [slug]);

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

    const fetchData = async () => {
        try {
            setLoading(true);
            const response = await axios.get(`${process.env.REACT_APP_API_URL}clinicMDUDoctorDetails/${slug}`);
            const blogResponse = await axios.get(`${process.env.REACT_APP_API_URL}randomBlog`);
            setDoctorData(response.data.data);
            setBlogData(blogResponse.data.data);


        } catch (error) {
            console.error('Error fetching data:', error);
        } finally {
            setLoading(false);
        }

    }

    const currentPageUrl = window.location.href;
    return (
        <>
            <MetaTags
                title={doctorData?.expert_name}
                description= "Wistle And Smile Doctor for the treatment "
                keywords="Whistle , Smile  , Clinic Doctor ,  General Dentistry "
                url={currentPageUrl}
            />
            <Header />


            {loading ? <Loading /> :
                doctorData === null ?
                    <PageNotFound />

                    :
                    <div className="pgBlog pgLocDr">

                        <section className="breadcrumbs">
                            <div className="container clearfix">
                                <div className="dv"><Link to="/home">Home</Link></div>
                                <div className="dv"><Link to="/location">Location</Link></div>
                                <div className="dv">Dr {doctorData.expert_name}</div>
                            </div>
                        </section>

                        <section className="section sec1">
                            <div className="container">
                                <div className="ct">
                                    <div className="lt">
                                        <img className="pc" 
                                            src={`${process.env.REACT_APP_API_S3}mdu_doctors/${doctorData?.employee_code}.jpeg`}
                                            onError={(e) => {
                                            e.target.onerror = null;
                                            e.target.src = "/images/doctor-icon.jpg";
                                            }}
                                            alt={doctorData?.image_alt}
                                            title={doctorData?.image_alt}
                                        />
                                        <div className="lks">
                                            <div className="lc">
                                                <img  src="/images/ic_location2.svg" alt='location-img'/>
                                                {doctorData.expert_city}
                                            </div>
                                            <div className="btn_1" style={{ cursor: "pointer" }} onClick={() => setIsOpen(true)}>Book a Free Consultation </div>
                                        </div>
                                    </div>
                                    <div className="rt">
                                        <h1>{doctorData.expert_name}</h1>
                                        <div className="t2">{doctorData.degree} ({doctorData.specializations})</div>
                                        <div className="bx">
                                            <div className="it">
                                                <div className="t3">Dental Cases</div>
                                                <div className="t4">{doctorData.expert_cases}</div>
                                            </div>
                                            <div className="it">
                                                <div className="t3">EXPERIENCE</div>
                                                <div className="t4">{doctorData.expert_experience ? `${doctorData.expert_experience} Years` : ""}</div>
                                            </div>
                                        </div>
                                        <p>{doctorData.expert_detail}</p>
                                        <p><b>Languages known:</b> {doctorData.languages_known ? doctorData.languages_known : " Hindi, English"}</p>
                                        <div className="t5">Specializations</div>
                                        <div className="li">{doctorData.specializations}</div>
                                    </div>
                                </div>

                                <div className="title">
                                    <h2>Articles By Our <span>Expert Dentists</span></h2>
                                </div>


                                <div className="grd">
                                    {blogData.map((blog, index) => {
                                        return (
                                            <div className="item" key={index}>
                                                <div className="dv">
                                                    <div className="pc">
                                                        <a href={`/blog/${blog?.type_name.toLowerCase()}/${blog?.slug}`}>
                                                        <img src={blog?.image} alt={blog?.image_alt_text} title={blog?.meta_tag_title}/>
                                                        </a>
                                                        </div>
                                                </div>
                                                <div className="tg">{blog.type_name}</div>
                                                <div className="clear"></div>
                                                <div className="tx">
                                                    <a style={{ color: "#000000" }} href={`/blog/${blog?.type_name.toLowerCase()}/${blog?.slug}`}>{blog.blog_title}</a>
                                                </div>
                                                <div className="tx2">
                                                    <img src={blog?.author_image} alt={blog?.author_name} title={blog?.author_name}  />
                                                    {configData?.configData?.blog_text}<br />Written by <Link to={`/doctor-profile/${blog?.author_name_slug}`}> {blog.author_name}</Link>
                                                </div>
                                                {/* <div className="tx3">{moment(blog.published_date).format('MMM DD, YYYY')} · {blog.read_time} min read</div> */}
                                                {blog.updated_at !== null ? (

                                                    <div className="tx3">{moment(blog.updated_at).format('MMM DD, YYYY')} · {blog.read_time} min read</div>
                                                ) : (

                                                    blog.published_date !== null && (

                                                        <div className="tx3">{moment(blog.published_date).format('MMM DD, YYYY')} · {blog.read_time} min read</div>
                                                    )
                                                )}
                                                <Link className="lk" to={`/blog/${blog?.type_name.toLowerCase()}/${blog?.slug}`} >Read More</Link>

                                            </div>

                                        )
                                    })}

                                </div>
                            </div>
                        </section>
                        <BookingPopup isOpen={isOpen} onClose={() => setIsOpen(false)} selectedClinic={doctorData} selectedDoctor={doctorData.employee_code}  is_mdu_doctor={"yes"} isFormType ={"consultation"}/>

                    </div>
            }
            <Footer />
        </>

    )
}
export default LocationMduDoctorProfile;