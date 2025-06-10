import React, { useEffect, useState } from "react";
import Header from "../layouts/Header.js";
import Footer from "../layouts/Footer.js";
import Loading from "../Loading.js";
import axios from "axios";
import { Link } from "react-router-dom";
import MetaTags from "../MetaTags.js";
import DynamicWebPageSchema from "../Schema/DynamicWebpageSchema.js";

const Blog = () => {
  const [loading, setLoading] = useState(true);
  const [blogData, setBlogData] = useState([]);
  const [cms, setCms] = useState([]);
  const [windowWidth, setWindowWidth] = useState(window.innerWidth);
  const [firstGallery, setFirstGallery] = useState([]);

  useEffect(() => {
    const scrollToTop = () => {
      setTimeout(() => {
        window.scrollTo(0, 0);
      }, 100);
    };
    scrollToTop();
  }, []);

  useEffect(() => {
    fetchData();
    getGalleryData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      const response = await axios.get(
        `${process.env.REACT_APP_API_URL}allBlogCategory`
      );
      const cmsResponse = await axios.get(
        `${process.env.REACT_APP_API_URL}cms`
      );
      const cmsData = cmsResponse.data.data.filter(
        (item) => item.slug === "blogs"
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
    const { image_url, mobile_img_url, img_alt_text, img_title } = data;
    const title = "Blog banner";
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

  return (
    <>
      <MetaTags
        title={cms[0]?.title}
        description={cms[0]?.meta_tag_description}
        keywords={cms[0]?.meta_tag_keyword}
      />

      <Header />
      <DynamicWebPageSchema pageType="blog" data={cms[0]} />

      {loading ? (
        <Loading />
      ) : (
        <div className="pgMedia pgBlog">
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
              <div className="dv">Blogs</div>
            </div>
          </section>

          <section className="section sec2">
            <div className="container">
              <div className="title">
                <h2>
                  Blogs <span></span>
                </h2>
                <h4>
                  Check out our blog section for oral health tips and tricks
                </h4>
              </div>
              <div className="grd">
                {blogData.map((blog, index) => {
                  return (
                    <Link
                      to={`/blog/${blog.slug}`}
                      className="item"
                      key={index}
                    >
                      <div className="dv">
                        <div className="pc">
                          <img
                            src={blog?.image_url}
                            alt={blog?.img_alt_text}
                            title={blog?.img_title}
                          />
                        </div>
                        <div className="tx3">{blog.type_name}</div>
                      </div>
                    </Link>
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
export default Blog;
