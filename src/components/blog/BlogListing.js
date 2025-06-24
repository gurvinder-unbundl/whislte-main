import React, { useEffect, useState, useCallback } from "react";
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

const BlogListing = () => {
  const { slug } = useParams();
  const location = useLocation();
  const configData = useConfig();
  
  // State management
  const [loading, setLoading] = useState(true);
  const [blogData, setBlogData] = useState([]);
  const [cms, setCms] = useState([]);
  const [firstGallery, setFirstGallery] = useState([]);
  const [error, setError] = useState(false);
  const [windowWidth, setWindowWidth] = useState(window.innerWidth);
  
  // Memoized values
  const parts = location.pathname.split("/");
  const slugs = parts[parts.length - 1] + "-" + parts[parts.length - 2];

  // Scroll to top effect
  useEffect(() => {
    const scrollToTop = () => {
      setTimeout(() => {
        window.scrollTo(0, 0);
      }, 100);
    };
    scrollToTop();
  }, []);

  // Window resize handler
  useEffect(() => {
    const handleResize = () => {
      setWindowWidth(window.innerWidth);
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Fetch gallery data
  const getGalleryData = useCallback(async () => {
    try {
      const result = await axios.get(`${process.env.REACT_APP_API_URL}gallery`);
      const data = result.data.data;
      const firstGallery = data.filter((item) => item.id === 162);
      setFirstGallery(firstGallery);
    } catch (error) {
      console.error("Error fetching gallery data:", error);
      // Don't set error state for gallery failure as it's not critical
    }
  }, []);

  // Main data fetching
  const fetchData = useCallback(async () => {
    try {
      // Reset states
      setLoading(true);
      setError(false);
      setBlogData([]);
      setCms([]);

      // Parallel API calls for better performance
      const [blogResponse, cmsResponse] = await Promise.all([
        axios.get(`${process.env.REACT_APP_API_URL}BlogByCategory/${slug}`),
        axios.get(`${process.env.REACT_APP_API_URL}cms`)
      ]);

      // Validate blog response
      if (!blogResponse.data || !blogResponse.data.data || !Array.isArray(blogResponse.data.data)) {
        setError(true);
        return;
      }

      const blogData = blogResponse.data.data;
      
      // Check if we have any blog data
      if (blogData.length === 0) {
        setError(true);
        return;
      }

      setBlogData(blogData);

      // Process CMS data
      if (cmsResponse.data && cmsResponse.data.data) {
        const cmsData = cmsResponse.data.data.filter(
          (item) => item.slug === slugs
        );
        setCms(cmsData);
      }

    } catch (error) {
      console.error("Error fetching data:", error);
      
      // Determine if it's a 404 or server error
      if (error.response && error.response.status === 404) {
        setError(true);
      } else {
        // For other errors, still show error page
        setError(true);
      }
    } finally {
      setLoading(false);
    }
  }, [slug, slugs]);

  // Effects for data fetching
  useEffect(() => {
    fetchData();
  }, [fetchData]);

  useEffect(() => {
    getGalleryData();
  }, [getGalleryData]);

  // Memoized banner component
  const BannerSlide = React.memo(({ data }) => {
    const { image_url, mobile_img_url, img_title, img_alt_text } = data;
    const [imageLoaded, setImageLoaded] = useState(false);
    const updatedSrc = windowWidth < 767 ? mobile_img_url : image_url;

    useEffect(() => {
      const image = new Image();
      image.onload = () => {
        setImageLoaded(true);
      };
      image.onerror = () => {
        setImageLoaded(true); // Still show something even if image fails
      };
      image.src = updatedSrc;

      return () => {
        image.onload = null;
        image.onerror = null;
      };
    }, [updatedSrc]);

    return (
      <div className="pc">
        {!imageLoaded && <div className="image-placeholder">Loading...</div>}
        <img
          loading="lazy"
          src={updatedSrc}
          alt={img_alt_text || "Banner image"}
          title={img_title || "Banner"}
          style={{ display: imageLoaded ? 'block' : 'none' }}
          onLoad={() => setImageLoaded(true)}
          onError={() => setImageLoaded(true)}
        />
      </div>
    );
  });

  // Early returns for better performance and clarity
  if (loading) {
    return (
      <>
        <MetaTags
          title="Loading..."
          description="Loading blog content"
          keywords=""
        />
        <Header />
        <Loading />
        <Footer />
      </>
    );
  }

  if (error || blogData.length === 0) {
    return (
      <>
        <MetaTags
          title="Page Not Found"
          description="The requested blog category was not found"
          keywords=""
        />
        <Header />
        <PageNotFound />
        <Footer />
      </>
    );
  }

  return (
    <>
      <MetaTags
        title={cms[0]?.title || `${blogData[0]?.type_name} - Blog`}
        description={cms[0]?.meta_tag_description || `Browse ${blogData[0]?.type_name} blog posts`}
        keywords={cms[0]?.meta_tag_keyword || blogData[0]?.type_name}
      />
      <Header />
      <DynamicWebPageSchema pageType="blog-list" data={blogData[0]} />
      
      <div className="pgBlog">
        {/* Banner Section */}
        <section className="topbanner">
          {firstGallery.length > 0 && firstGallery.map((data, index) => (
            <BannerSlide key={index} data={data} />
          ))}
          <div className="container">
            <h1>Whistle Blogs</h1>
          </div>
        </section>

        {/* Breadcrumbs */}
        <section className="breadcrumbs">
          <div className="container clearfix">
            <div className="dv">
              <Link to="/">Home</Link>
            </div>
            <div className="dv">
              <Link to="/blog">Blogs</Link>
            </div>
            <div className="dv">{blogData[0]?.type_name}</div>
          </div>
        </section>

        {/* Blog Grid */}
        <section className="section sec1">
          <div className="container">
            <div className="title">
              <h2>{blogData[0]?.type_name}</h2>
            </div>
            <div className="grd">
              {blogData.map((blog, index) => (
                <div className="item" key={blog.id || index}>
                  <div className="dv">
                    <div className="pc">
                      <Link to={`/blog/${slug}/${blog.slug}`}>
                        <img
                          src={blog?.image}
                          alt={blog?.image_alt_text || blog?.blog_title}
                          title={blog?.img_title || blog?.blog_title}
                          loading="lazy"
                        />
                      </Link>
                    </div>
                  </div>
                  <div className="tg">{blog.type_name}</div>
                  <div className="clear"></div>
                  <div className="tx">
                    <Link
                      style={{ color: "#000000" }}
                      to={`/blog/${slug}/${blog.slug}`}
                    >
                      {blog.blog_title}
                    </Link>
                  </div>
                  <div className="tx2">
                    {blog?.author_image && (
                      <img
                        src={blog.author_image}
                        alt={blog?.author_name || "Author"}
                        title={blog?.author_name || "Author"}
                      />
                    )}
                    {configData?.configData?.blog_text}
                    <br />
                    Written by{" "}
                    <Link to={`/doctor-profile/${blog?.author_name_slug}`}>
                      {blog.author_name}
                    </Link>
                  </div>
                  
                  {/* Date display with proper fallback */}
                  {blog.updated_at ? (
                    <div className="tx3">
                      {moment(blog.updated_at).format("MMM DD, YYYY")} ·{" "}
                      {blog.read_time} min read
                    </div>
                  ) : blog.published_date ? (
                    <div className="tx3">
                      {moment(blog.published_date).format("MMM DD, YYYY")} ·{" "}
                      {blog.read_time} min read
                    </div>
                  ) : null}
                  
                  <Link className="lk" to={`/blog/${slug}/${blog.slug}`}>
                    Read More
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
      <Footer />
    </>
  );
};

export default BlogListing;