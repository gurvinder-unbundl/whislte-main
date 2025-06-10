import React, { useEffect, useState } from 'react';
import Header from "../layouts/Header.js";
import Footer from "../layouts/Footer.js";
import Loading from "../Loading.js";
import axios from "axios";
import useDocumentMeta from '../useDocumentMeta.js';
import { Link, useParams } from 'react-router-dom'
import PageNotFound from "../PageNotFound.js";
import { useConfig } from '../ConfigContext.js';
import moment from 'moment';
import MetaTags from "../MetaTags.js";
// import required modules
const DoctorProfile = () => {
    const { author } = useParams(); // Access the id parameter from the URL
    const [loading, setLoading] = useState(true);
    const [blogData, setBlogData] = useState([]);
    const configData = useConfig();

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
        fetchData();
    }, [author]);


    const fetchData = async () => {
        try {
            setLoading(true);
            const response = await axios.get(`${process.env.REACT_APP_API_URL}BlogByAuthor/${author}`);
          
            setBlogData(response.data.data);

        } catch (error) {
            console.error('Error fetching data:', error);
        } finally {
            setLoading(false);
        }

    }

    return (
      <>
        <MetaTags
          title={blogData[0]?.author_name}
          description={`Best Dental and Orthodontic Clinic in ${blogData[0]?.author_name}`}
          keywords="Whistle , Smile  , Clinic  "
        />
        <Header />

        {loading ? (
          <Loading />
        ) : blogData.length === 0 ? (
          <PageNotFound />
        ) : (
          <div className="pgBlog pgDr">
            <section className="breadcrumbs">
              <div className="container clearfix">
                <div className="dv">
                  <Link to="/">Home</Link>
                </div>
                <div className="dv">
                  <Link to="/blog">Blog</Link>
                </div>
                <div className="dv"> {blogData[0].author_name}</div>
              </div>
            </section>

            <section className="section sec1">
              <div className="container">
                <div className="title">
                  <img
                    src={blogData[0]?.profile_image}
                    alt={blogData[0]?.author_name}
                    title={blogData[0]?.author_name}
                  />
                  <h1> {blogData[0].author_name}</h1>
                  <h3>{blogData[0].author_expertise}</h3>
                  <h4
                  dangerouslySetInnerHTML={{ __html: blogData[0]?.author_detail }}
                  />
                  {/* <h4>{blogData[0].author_detail}</h4> */}
                </div>
                <div className="grd">
                  {blogData.map((blog, index) => {
                    return (
                      <div className="item" key={index}>
                        <div className="dv">
                          <div className="pc">
                          <a href={`/blog/${blog?.type_name.toLowerCase()}/${blog?.slug}`}>
                            <img src={blog?.image} alt={blog?.image_alt_text} title={blog?.meta_tag_title} />
                            </a>
                          </div>
                        </div>
                        <div className="tg">{blog.type_name}</div>
                        <div className="clear"></div>
                        <div className="tx">
                        <a style={{ color: "#000000" }} href={`/blog/${blog?.type_name.toLowerCase()}/${blog?.slug}`}>{blog.blog_title}</a>
                        </div>
                        <div className="tx2">
                          <img src={blog.author_image}  alt={blog?.author_name} title={blog?.author_name} />
                          {configData?.configData?.blog_text}
                          <br />
                          Written by{" "}
                          <Link to={`/doctor-profile/${blog.author_name.replace(/ /g, '-')}`}>
                            {blog.author_name}
                          </Link>
                        </div>
                        {/* <div className="tx3">{moment(blog.published_date).format('MMM DD, YYYY')} · {blog.read_time} min read</div> */}
                        {blog.updated_at !== null ? (
                          <div className="tx3">
                            {moment(blog.updated_at).format("MMM DD, YYYY")} ·{" "}
                            {blog.read_time} min read
                          </div>
                        ) : (
                          blog.published_date !== null && (
                            <div className="tx3">
                              {moment(blog.published_date).format(
                                "MMM DD, YYYY"
                              )}{" "}
                              · {blog.read_time} min read
                            </div>
                          )
                        )}
                        <Link className="lk" to={`/blog/${blog?.type_name.toLowerCase()}/${blog?.slug}`}>
                          Read More
                        </Link>
                      </div>
                    );
                  })}
                </div>
                
              </div>
            </section>
          </div>
        )}
        <Footer />
      </>
    );
}
export default DoctorProfile;