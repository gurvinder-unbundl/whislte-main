import React, { useEffect, useState } from "react";
import Header from "../layouts/Header.js";
import Footer from "../layouts/Footer.js";
import Loading from "../Loading.js";
import axios from "axios";
import { Link, useParams } from "react-router-dom";
import PageNotFound from "../PageNotFound.js";
import moment from "moment";
import { useConfig } from "../ConfigContext.js";
import { useLocation } from "react-router-dom";
import MetaTags from "../MetaTags.js";
import DynamicWebPageSchema from "../Schema/DynamicWebpageSchema.js";

// import required modules
const BlogListing = () => {
  const { slug } = useParams(); // Access the id parameter from the URL
  const [loading, setLoading] = useState(false);
  const [blogData, setBlogData] = useState([]);
  const configData = useConfig();
  const [cms, setCms] = useState([]);
  const location = useLocation();
  const parts = location.pathname.split("/");
  const slugs = parts[parts.length - 1] + "-" + parts[parts.length - 2];
  const [windowWidth, setWindowWidth] = useState(window.innerWidth);
  const [firstGallery, setFirstGallery] = useState([]);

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
  }, [slug]);

  const fetchData = async () => {
    try {
      setLoading(true);
      const response = await axios.get(
        `${process.env.REACT_APP_API_URL}BlogByCategory/${slug}`
      );
      const cmsResponse = await axios.get(
        `${process.env.REACT_APP_API_URL}cms`
      );
      const cmsData = cmsResponse.data.data.filter(
        (item) => item.slug === slugs
      );
      setCms(cmsData);
      setBlogData(response.data.data);
    } catch (error) {
      console.error("Error fetching data:", error);
    } finally {
      setLoading(false);
    }
  };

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
    const { image_url, mobile_img_url, img_title, img_alt_text } = data;
    const title = "Media banner";
    const updatedSrc = windowWidth < 767 ? mobile_img_url : image_url;

    useEffect(() => {
      const image = new Image();
      image.onload = () => {
        setLoading(false);
      };
      image.src = updatedSrc;

      return () => {
        image.onload = null;
      };
    }, [updatedSrc]);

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

    const firstGallery = data.filter((item) => item.id === 162);

    setFirstGallery(firstGallery);
  };

  useEffect(() => {
    getGalleryData();
  }, []);

  return (
    <>
      <MetaTags
        title={cms[0]?.title}
        description={cms[0]?.meta_tag_description}
        keywords={cms[0]?.meta_tag_keyword}
      />
      <Header />

      <DynamicWebPageSchema pageType="blog-list" data={blogData[0]} />
      {loading ? (
        <Loading />
      ) : blogData.length === 0 ? (
        <PageNotFound />
      ) : (
        <div className="pgBlog">
          <section className="topbanner">
            {firstGallery.map((data, index) => (
              <BannerSlide key={index} data={data} />
            ))}
            <div className="container">
              <h1>Whistle Blogs</h1>
            </div>
          </section>

          <section className="breadcrumbs">
            <div className="container clearfix">
              <div className="dv">
                <Link to="/">Home</Link>
              </div>
              <div className="dv">
                <Link to="/blog">Blogs</Link>
              </div>
              <div className="dv">{blogData[0].type_name}</div>
            </div>
          </section>

          <section className="section sec1">
            <div className="container">
              <div className="title">
                <h2>{blogData[0].type_name}</h2>
              </div>
              <div className="grd">
                {blogData.map((blog, index) => {
                  return (
                    <div className="item" key={index}>
                      <div className="dv">
                        <div className="pc">
                          <a href={`/blog/${slug}/${blog.slug}`}>
                            <img
                              src={blog?.image}
                              alt={blog?.image_alt_text}
                              title={blog?.img_title}
                            />
                          </a>
                        </div>
                      </div>
                      <div className="tg">{blog.type_name}</div>
                      <div className="clear"></div>
                      <div className="tx">
                        <a
                          style={{ color: "#000000" }}
                          href={`/blog/${slug}/${blog.slug}`}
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
                        <Link to={`/doctor-profile/${blog?.author_name_slug}`}>
                          {" "}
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
                            {moment(blog.published_date).format("MMM DD, YYYY")}{" "}
                            · {blog.read_time} min read
                          </div>
                        )
                      )}
                      <Link className="lk" to={`/blog/${slug}/${blog.slug}`}>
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
};
export default BlogListing;
