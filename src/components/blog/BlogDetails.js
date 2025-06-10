import React, { useEffect, useState } from "react";
import Header from "../layouts/Header.js";
import Footer from "../layouts/Footer.js";
import Loading from "../Loading.js";
import axios from "axios";
import { Link, useParams } from "react-router-dom";
import PageNotFound from "../PageNotFound.js";
import { useConfig } from "../ConfigContext.js";
import moment from "moment";

import Booking from "./Booking.js";
import PostComment from "./PostComment.js";
import MetaTags from "../MetaTags.js";
import {
  FacebookShareButton,
  WhatsappShareButton,
  TwitterShareButton,
  FacebookIcon,
  WhatsappIcon,
  TwitterIcon,
} from "react-share";
import DynamicWebPageSchema from "../Schema/DynamicWebpageSchema.js";

// import required modules
const BlogListing = () => {
  const { title } = useParams(); // Access the id parameter from the URL

  const [loading, setLoading] = useState(true);
  const [blogData, setBlogData] = useState(null);
  const [blogListData, setBlogListData] = useState(null);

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
    const script = document.createElement("script");
    script.src = "https://static.addtoany.com/menu/page.js";
    script.async = true;

    script.onload = () => {
      // Add attributes to anchor tags after the script has loaded
      const addAttributesToAnchors = () => {
        const anchors = document.querySelectorAll(".a2a_kit");
        anchors.forEach((anchor) => {
          const currentURL = window.location.href;
          const shareURL = `https://www.addtoany.com/add_to/${
            anchor.classList.contains("a2a_button_facebook")
              ? "facebook"
              : anchor.classList.contains("a2a_button_twitter")
              ? "twitter"
              : "whatsapp"
          }?linkurl=${encodeURIComponent(
            currentURL
          )}&linkname=${encodeURIComponent(document.title)}&linknote=`;

          anchor.setAttribute("href", shareURL);
          anchor.setAttribute("target", "_blank");
          anchor.setAttribute("rel", "nofollow noopener");
        });
      };
      // Call the function to add attributes to anchors
      addAttributesToAnchors();
    };

    document.head.appendChild(script);

    return () => {
      document.head.removeChild(script);
    };
  }, []);

  useEffect(() => {
    fetchData();
  }, [title]);

  const fetchData = async () => {
    try {
      setLoading(true);
      const response = await axios.get(
        `${process.env.REACT_APP_API_URL}BlogByTitle/${title}`
      );
      const blogListResponse = await axios.get(
        `${process.env.REACT_APP_API_URL}BlogByCategory/${response.data.data.type_name}`
      );
      const blogListData = blogListResponse?.data?.data?.filter(
        (data) => data.id !== response?.data?.data?.id
      );
      setBlogData(response?.data?.data);

      setBlogListData(blogListData);
    } catch (error) {
      console.error("Error fetching data:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleTabClick = (tabId) => {
    const section = document.getElementById(`content${tabId}`);
    if (section) {
      const offset = 80;
      const topPos =
        section.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top: topPos, behavior: "smooth" });
    }
  };

  return (
    <>
    <style>
      {`table{width:100%;border-collapse:collapse;margin:20px 0;font-size:18px;text-align:left}th,td{border:1px solid #ddd;padding:10px}th{background-color:#f4f4f4;font-weight:bold}tbody tr:first-child td{font-weight:bold}tr:nth-child(even){background-color:#f9f9f9}tr:hover{background-color:#f1f1f1;transition:background-color .3s ease-in-out}@media (max-width:768px){div[id^="content"]{overflow-x:auto;display:block}div[id^="content"] table{width:100%;max-width:600px;border-collapse:collapse}td{font-size:14px}}
`}
    </style>
      <MetaTags
        title={blogData?.meta_tag_title}
        description={blogData?.meta_tag_description}
        keywords={blogData?.meta_tag_keyword}
      />
      <Header />
      <DynamicWebPageSchema pageType="blog-content" data={blogData} />
      {loading ? (
        <Loading />
      ) : blogData === null ? (
        <PageNotFound />
      ) : (
        <>
          <div className="pgBlog pgDetail">
            <section className="breadcrumbs" id="sec1">
              <div className="container clearfix">
                <div className="dv">
                  <Link to="/">Home</Link>
                </div>
                <div className="dv">
                  <Link to="/blog">Blog</Link>
                </div>
                <div className="dv">
                  <Link to={`/blog/${blogData?.type_name.toLowerCase()}`}>
                    {blogData?.type_name}
                  </Link>
                </div>
                <div className="dv">{blogData.blog_title}</div>
              </div>
            </section>

            <section className="sec0">
              <div className="container clearfix">
                <div className="lft">
                  <div className="btext">
                    <div className="pc">
                      <img
                        src={blogData?.big_image}
                        alt={blogData?.image_alt_text}
                        title={blogData?.meta_tag_title}
                      />
                    </div>
                    <div className="tg">{blogData.type_name}</div>
                    <div className="clear"></div>
                    <h1>{blogData.blog_title}</h1>
                    <div className="tp_ct">
                      <div className="l">
                        <img
                          className="author-img"
                          src={blogData?.author_image}
                          alt={blogData?.author_name}
                          title={blogData?.author_name}
                        />
                        {configData?.configData?.blog_text}
                        <br />
                        Written by{" "}
                        <Link
                          to={`/doctor-profile/${blogData?.author_name_slug}`}
                        >
                          {blogData.author_name}
                        </Link>
                      </div>

                      {blogData.updated_at !== null ? (
                        <div className="r">
                          {moment(blogData.updated_at).format("MMM DD, YYYY")} ·{" "}
                          {blogData.read_time} min read
                        </div>
                      ) : (
                        blogData.published_date !== null && (
                          <div className="r">
                            {moment(blogData.published_date).format("YYYY-MM-DD HH:mm:ss")} · {blogData.read_time} min read
                          </div>

                        
                        )
                       
                      )}
                    </div>
                    {console.log(moment(blogData.published_date).format("YYYY-MM-DD HH:mm:ss"))}
                    {/* <div className="a2a_kit"> */}
                    <div className="smo">
                      <FacebookShareButton
                        className="smo-share-btn"
                        url={window.location.href}
                      >
                        <img src="/images/ic_wh_fb.svg" alt="fb-img" />
                      </FacebookShareButton>
                      <WhatsappShareButton
                        className="smo-share-btn"
                        url={window.location.href}
                      >
                        <img src="/images/ic_wh_wp.svg" alt="wh-img" />
                      </WhatsappShareButton>
                      <TwitterShareButton
                        className="smo-share-btn"
                        url={window.location.href}
                      >
                        <img src="/images/ic_wh_twitter.svg" alt="tw-img" />
                      </TwitterShareButton>
                    </div>
                    {/* </div> */}

                    <div
                      className="blog-text"
                      dangerouslySetInnerHTML={{ __html: blogData.content }}
                    ></div>

                    <div className="ct clearfix clear">
                      <div className="tx">Contents</div>
                      {blogData.blog_details_content.map((content, index) => {
                        return (
                          <Link
                            onClick={() => handleTabClick(index)}
                            key={index}
                          >
                            {content.heading}
                          </Link>
                        );
                      })}
                    </div>

                    {blogData.blog_details_content.map((content, index) => (
                      <div key={index} id={`content${index}`}>
                        <h2 className="h1">{content.heading}</h2>
                        <div
                          dangerouslySetInnerHTML={{
                            __html: content.details,
                          }}
                        ></div>
                      </div>
                    ))}

                    <div className="h1">
                      Tag <span>Cloud</span>
                    </div>
                    {blogData?.tags?.split(",").map((tag, index) => {
                      return (
                        <Link className="tg" key={index}>
                          {tag}
                        </Link>
                      );
                    })}

                    <div className="clear"></div>
                  </div>
                  <PostComment blog_id={blogData.id} />
                  <div className="section sec1">
                    {blogListData.length > 0 && (
                      <>
                        <div className="title">
                          <h2>
                            You May <span>Also Like</span>
                          </h2>
                        </div>
                        <div className="grd">
                          {blogListData.map((blog, index) => {
                            return (
                              <div className="item" key={index}>
                                <div className="dv">
                                  <div className="pc">
                                    <a
                                      href={`/blog/${blog?.type_name.toLowerCase()}/${
                                        blog?.slug
                                      }`}
                                    >
                                      <img
                                        src={blog?.image}
                                        alt={blog?.image_alt_text}
                                        title={blog?.meta_tag_title}
                                      />
                                    </a>
                                  </div>
                                </div>
                                <div className="tg">{blogData.type_name}</div>
                                <div className="clear"></div>
                                <div className="tx">
                                  <a
                                    style={{ color: "#000000" }}
                                    href={`/blog/${blog?.type_name.toLowerCase()}/${
                                      blog?.slug
                                    }`}
                                  >
                                    {blog.blog_title}
                                  </a>
                                </div>
                                <div className="tx2">
                                  <img
                                    src={blog?.author_image}
                                    alt={blog?.author_name}
                                    title={blog?.author_name}
                                  />
                                  {configData?.configData?.blog_text}
                                  <br />
                                  Written by{" "}
                                  <Link
                                    to={`/doctor-profile/${blog?.author_name_slug}`}
                                  >
                                    {blog.author_name}
                                  </Link>
                                </div>

                                {blog.updated_at !== null ? (
                                  <div className="tx3">
                                    {moment(blog.updated_at).format(
                                      "MMM DD, YYYY"
                                    )}{" "}
                                    · {blog.read_time} min read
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
                                <Link
                                  className="lk"
                                  to={`/blog/${blog?.type_name.toLowerCase()}/${
                                    blog?.slug
                                  }`}
                                >
                                  Read More
                                </Link>
                              </div>
                            );
                          })}
                        </div>
                      </>
                    )}
                  </div>
                </div>
                <div className="rgt">
                  <Booking />
                </div>
              </div>
            </section>
          </div>
        </>
      )}
      <Footer />
    </>
  );
};
export default BlogListing;
