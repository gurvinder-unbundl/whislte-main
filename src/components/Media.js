import React, { useEffect, useState, useRef } from "react";
import Header from "./layouts/Header.js";
import Footer from "./layouts/Footer.js";
import Loading from "./Loading.js";
import axios from "axios";
import { Link } from "react-router-dom";
import MetaTags from "./MetaTags.js";
import InfiniteScroll from "react-infinite-scroll-component";
import DynamicWebPageSchema from "./Schema/DynamicWebpageSchema.js";

const Media = () => {
  const [loading, setLoading] = useState(true);
  const [windowWidth, setWindowWidth] = useState(window.innerWidth);
  const [apiData, setApiData] = useState([]);
  const [cms, setCms] = useState([]);
  const [firstGallery, setFirstGallery] = useState([]);
  const [nextPageUrl, setNextPageUrl] = useState(null);
  const endOfContentRef = useRef(null);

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
    const title = "Media banner";
    const updatedSrc = windowWidth < 767 ? mobile_img_url : image_url;

    useEffect(() => {
      const image = new Image();
      image.onload = () => {
        setLoading(false); // Set loading to false when the image is loaded
      };
      image.src = updatedSrc;

      return () => {
        // Clean up the image onload event listener
        image.onload = null;
      };
    }, [updatedSrc]);

    // if (loading) {
    //     return <div>Loading...</div>; // Show loading text while loading
    // }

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

  const fetchData = async () => {
    try {
      setLoading(true);
      const response = await axios.get(`${process.env.REACT_APP_API_URL}media`);
      const cmsResponse = await axios.get(
        `${process.env.REACT_APP_API_URL}cms`
      );
      const cmsData = cmsResponse.data.data.filter(
        (item) => item.slug === "media"
      );
      setCms(cmsData);
      setApiData(response.data.data.data);
      setNextPageUrl(response.data.data.next_page_url);

      //  await Promise.all([getGalleryData()]);
    } catch (error) {
      console.error("Error fetching data: ", error);
    } finally {
      setLoading(false);
    }
  };

  const getGalleryData = async () => {
    const result = await axios.get(`${process.env.REACT_APP_API_URL}gallery`);
    const data = result.data.data;

    const firstGallery = data.filter((item) => item.id === 144);

    setFirstGallery(firstGallery);
  };

  const fetchNextPage = async () => {
    try {
      setLoading(true);
      const response = await axios.get(nextPageUrl);

      setApiData((prevData) => [...prevData, ...response.data.data.data]);
      setNextPageUrl(response.data.data.next_page_url);
      endOfContentRef.current.scrollIntoView({ behavior: "smooth" });
    } catch (error) {
      console.error("Error fetching next page data: ", error);
    } finally {
      setLoading(false);
    }
  };

  const currentPageUrl = window.location.href;

  return (
    <>
      <MetaTags
        title={cms[0]?.meta_tag_title}
        description={cms[0]?.meta_tag_description}
        keywords={cms[0]?.meta_tag_keyword}
        url={currentPageUrl}
      />
      <Header />
      <DynamicWebPageSchema pageType="media" data={cms[0]} />

      {loading ? (
        <Loading />
      ) : (
        <>
          <div className="pgMedia">
            <section className="topbanner">
              {firstGallery.map((data, index) => (
                <BannerSlide key={index} data={data} />
              ))}
              <div className="container">
                <h1>Media</h1>
              </div>
            </section>

            <section className="breadcrumbs">
              <div className="container clearfix">
                <div className="dv">
                  <Link to="/">Home</Link>
                </div>
                <div className="dv">Media</div>
              </div>
            </section>
            <section className="section sec2">
              <div className="container">
                <div className="title">
                  <h2>
                    In The <span>News</span>
                  </h2>
                  <h3>Catch up on our latest news and information</h3>
                </div>
                <div className="infinite-scroll-container">
                  <InfiniteScroll
                    dataLength={apiData.length}
                    next={nextPageUrl ? fetchNextPage : () => {}}
                    hasMore={nextPageUrl !== null}
                    loader={
                      <div className="loader">
                        <Loading />
                      </div>
                    }
                    endMessage={<p></p>}
                    scrollThreshold={0.55}
                  >
                    <div className="grd">
                      {apiData.map((item) => (
                        <div className="item" key={item.id}>
                          <div className="dv">
                            <div className="pc">
                              <Link
                                to={item.link}
                                target="_blank"
                                rel="noopener noreferrer"
                              >
                                <img
                                  src={item?.image}
                                  alt={item?.img_alt_text}
                                  title={item?.img_title}
                                  loading="lazy"
                                />
                              </Link>
                            </div>
                            {item.link && (
                              <div className="play">
                                <Link
                                  to={item.link}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                >
                                  <img
                                    src="images/ic_play3.svg"
                                    alt="play-img"
                                  />
                                </Link>
                              </div>
                            )}
                          </div>
                          <div className="tx">{item.title}</div>
                          <div className="tx2">{item.description}</div>
                          {item.link && (
                            <Link
                              className="lk"
                              to={item.link}
                              target="_blank"
                              rel="noopener noreferrer"
                            >
                              Read More
                            </Link>
                          )}
                        </div>
                      ))}
                    </div>
                  </InfiniteScroll>
                  <div ref={endOfContentRef} />
                </div>
                {nextPageUrl && (
                  <div className="loader-fixed">
                    <Loading />
                  </div>
                )}
              </div>
            </section>
          </div>
        </>
      )}

      <Footer />
    </>
  );
};

export default Media;
