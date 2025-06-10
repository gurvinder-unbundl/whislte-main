import React, { useEffect, useState, useRef,Suspense } from "react";
import LazyLoad from 'react-lazyload';

import { Link } from "react-router-dom";
import { Swiper, SwiperSlide } from "swiper/react";
import axios from "axios";

import "swiper/css";
import "swiper/css/effect-fade";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "swiper/css/autoplay";

import { Navigation, Pagination, Autoplay } from "swiper/modules";
import { useConfig } from "./ConfigContext";


const Header = React.lazy(() => import("./layouts/Header"));
const Footer = React.lazy(() => import("./layouts/Footer"));
const Loading = React.lazy(() => import("./Loading"));
const BookingScanPopup = React.lazy(() => import("./BookingScanPopup"));
const MetaTags = React.lazy(() => import("./MetaTags"));


const Home = () => {
  const [windowWidth, setWindowWidth] = useState(window.innerWidth);
  const [popupVisible, setPopupVisible] = useState(false);
  const [bookingPopupVisible, setBookingPopupVisible] = useState(false);

  const [cms, setCms] = useState([]);
  const [blog, setBlog] = useState([]);
  const [firstGallery, setFirstGallery] = useState([]);
  const [secondGallery, setSecondGallery] = useState([]);
  const [thirdGallery, setThirdGallery] = useState([]);
  const [loading, setLoading] = useState(true);
  const [videoUrl, setVideoUrl] = useState(null);
  const videoRef = useRef(null);
  const { productTypeData } = useConfig();
  const [beforeAfterData, setBeforeAfterData] = useState([]);

  useEffect(() => {
    const handleResize = () => {
      setWindowWidth(window.innerWidth);
    };

    window.addEventListener("resize", handleResize);
    return () => 
      window.removeEventListener("resize", handleResize);
    
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      setBookingPopupVisible(true);
    }, 5000); 

    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const scrollToTop = () => {
      setTimeout(() => {
        window.scrollTo(0, 0);
      }, 100);
    };

    scrollToTop();
  }, []);

  const fetchData = async () => {
    try {
      const [
        cmsResponse,
        galleryResponse,
        blogResponse,
        beforeAfterDataResponse,
      ] = await Promise.all([
        axios.get(`${process.env.REACT_APP_API_URL}cms`),
        axios.get(`${process.env.REACT_APP_API_URL}gallery`),
        axios.get(`${process.env.REACT_APP_API_URL}randomBlog`),
        axios.get(`${process.env.REACT_APP_API_URL}GetBeforeAfterGalleryData/3`),
      ]);

      const cmsData = cmsResponse.data.data.filter(
        (item) => item.slug === "home-page"
      );
      const blogData = blogResponse?.data?.data;
      const galleryData = galleryResponse?.data?.data;
      const beforeAfter = beforeAfterDataResponse?.data?.data;

      const firstGalleryData = galleryData?.filter(
        (item) => item.gallery_category_id === 1
      );
      const secondGalleryData = galleryData?.filter(
        (item) => item.gallery_category_id === 2
      );
      const thirdGalleryData = galleryData?.filter(
        (item) => item.gallery_category_id === 32
      );

     
      setCms(cmsData);
      setBlog(blogData);
      setFirstGallery(firstGalleryData);
      setSecondGallery(secondGalleryData);
      setThirdGallery(thirdGalleryData);
      setBeforeAfterData(beforeAfter);
    } catch (error) {
      console.error("Error fetching data:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const BannerSlide = ({ data }) => {
    const { image_url, mobile_img_url, title } = data;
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
      <Suspense fallback={()=><div></div>}>
      <div className="item">
        <div className="pc">
        <LazyLoad fetchPriority="high">
          <img
            src={updatedSrc}
            alt={title}
            loading="lazy"
            width="420" // Specify width without "px"
            height="420" // Specify height without "px"
            style={{ maxWidth: '100%', height: 'auto' }} // Ensure responsiveness
          />
        </LazyLoad>
          
        </div>
        <div className="tx" dangerouslySetInnerHTML={{ __html: title }} />
      </div>
      </Suspense>
    );
  };

  const openPopupVideo = (url) => {
    setVideoUrl(url);
    setPopupVisible(true);
  };

  useEffect(() => {
    const handleCanPlayThrough = () => {
      if (videoRef.current && popupVisible) {
        videoRef.current
          .play()
          .then(() => {
            // console.log("Video started playing");
          })
          .catch((error) => {
          
            // console.error("Video playback failed: ", error.message);
          });
      }
    };

    videoRef.current?.addEventListener("canplaythrough", handleCanPlayThrough);

    return () => {
  
      videoRef.current?.removeEventListener(
        "canplaythrough",
        handleCanPlayThrough
      );
    };
  }, [popupVisible, videoUrl]);

  const closePopupVideo = () => {
    if (videoRef.current) {
      videoRef.current.pause();
    }
    setPopupVisible(false);
  };

  const handleBodyClick = (event) => {
    if (!event.target.closest(".popup_video")) {
      if (videoRef.current) {
        videoRef.current.pause();
      }
    }
  };

  useEffect(() => {
    document.body.addEventListener("click", handleBodyClick);
    return () => {
      document.body.removeEventListener("click", handleBodyClick);
    };
  }, []);


  console.log(firstGallery)
  return (
    <>
    <Suspense fallback={<div></div>}>
      <MetaTags
        title={cms[0]?.meta_tag_title}
        description={cms[0]?.meta_tag_description}
        keywords={cms[0]?.meta_tag_keyword}
      />
      <Header />
      {loading ? (
        <Loading />
      ) : (
        <>
          {popupVisible && (
            <div className="popup_video">
              <div className="dv">
                <div className="cl" onClick={closePopupVideo}>
                  <LazyLoad> <img src="images/btn_close.svg" alt="close" /></LazyLoad>
                </div>
                <video
                  ref={videoRef}
                  controls
                  style={{ height: "100%", width: "100%" }}
                >
                  <source src={videoUrl} type="video/mp4" />
                </video>
              </div>
            </div>
          )}

          {popupVisible}

          <div className="pgHome">
            {firstGallery?.length > 0 && (
              <section className="banner">
                <Swiper
                  slidesPerView={1}
                  spaceBetween={0}
                  effect={"fade"}
                  navigation={false}
                  pagination={{
                    clickable: true,
                  }}
                  modules={[Navigation, Pagination, Autoplay]}
                  className="mySwiper"
                  loop={true}
                  speed={2000}
                  autoplay={{ delay: 4000 }}
                >
                  {firstGallery?.map((data) => (
                    <SwiperSlide key={data.id}>
                      <BannerSlide data={data} />
                    </SwiperSlide>
                  ))}
                </Swiper>
              </section>
            )}

            <section className="hp_sec1">
              <div className="container">
                <div className="title">
                  <h2>
                    Unlock your smile’s <span>true potential</span>
                  </h2>
                  <h3>Step into a brighter, bolder you</h3>
                </div>
                <div className="pgProduct">
                  <section className="sec7">
                    <div className="swiper-container-wrapper">
                      <Swiper
                        pagination={{
                          clickable: true,
                        }}
                        loop={false}
                        spaceBetween={30}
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
                        className="mySwiper"
                      >
                        {beforeAfterData?.map((slide, index) => (
                          <SwiperSlide key={slide.id}>
                            <div className="item">
                              <div className="pc pc1">
                                <LazyLoad><img src={slide?.before_img} alt="img" /></LazyLoad>
                                <div className="lbl">Before</div>
                              </div>
                              <div className="pc pc2">
                               <LazyLoad><img src={slide?.after_img} alt="img" /></LazyLoad> 
                                <div className="lbl">After</div>
                              </div>
                              <div className="t1">{slide?.title}</div>
                            </div>
                          </SwiperSlide>
                        ))}
                      </Swiper>
                    </div>
                  </section>
                </div>
              </div>
            </section>

            {secondGallery?.length > 0 && (
              <section className="hp_sec2">
                <div className="container">
                  <div className="title">
                    <h2>
                      Feel your best, <span>look your best​</span>
                    </h2>
                    <h3>Find more reasons to show off that grin</h3>
                  </div>

                  <div className="swiper-container-wrapper">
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
                          slidesPerView: 2.5,
                          spaceBetween: 20,
                        },
                        980: {
                          slidesPerView: 3,
                          spaceBetween: 30,
                        },
                      }}
                      className="mySwiper"
                    >
                      {secondGallery?.map((data) => (
                        <SwiperSlide key={data.id}>
                          <div className="item">
                            <div className="pc">
                              <LazyLoad><img src={data?.image_url} alt={data?.title} /></LazyLoad>
                            </div>
                            <div className="grad">
                              <LazyLoad><img src="images/grad2.png" alt="img" /></LazyLoad>
                            </div>
                            <div className="tx">{data?.title}</div>
                          </div>
                        </SwiperSlide>
                      ))}
                    </Swiper>
                  </div>
                </div>
              </section>
            )}

            <div class="pgAbout">
              <section class="section sec3 rev">
                <div class="container">
                  <div class="lt">
                    <div class="pc">
                      <LazyLoad fetchPriority="high">
                      <img
                       
                        src = "https://whistle-website.s3.ap-south-1.amazonaws.com/s3gallery/1710328949_about_pic5.jpg"
                        alt="img"
                        loading="lazy"
                       
                      
                      />
                      </LazyLoad>
                    </div>
                  </div>
                  <div class="rt">
                    <div class="t1">
                      Easy, invisible <span>smile transformation</span>
                    </div>
                    <div class="t2">
                      Backed by modern tech & expert care
                    </div>
                    <div class="t3">
                      <p>
                        With advancements in dentistry, getting your dream smile is easy. At Whistle, we are leaders in smile transformation for all types of smiles.
                      </p>
                      <p>
                        Created using the best dental tech by top experts, Whistle makes getting a great smile easy for everyone.
                      </p>
                    </div>
                    <img src="https://whistle-website.s3.ap-south-1.amazonaws.com/s3gallery/1714553809_Clove_logo-01.png"
                    alt="clove-logo"
                      style={{ width: "200px",
                        margin: "auto"}}
                        />
                  </div>
                </div>
              </section>
            </div>

            <section className="hp_sec3">
              <div className="container">
                <div className="title">
                  <h2>
                    Crafted for a {" "}
                    <span>confident smile</span>
                  </h2>
                  <h3>
                  Experience the latest technology in smile transformation
                  </h3>
                </div>
                <div className="swiper-container-wrapper">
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
                        slidesPerView: 2,
                        spaceBetween: 20,
                      },
                      980: {
                        slidesPerView: 2,
                        spaceBetween: 40,
                      },
                    }}
                    className="mySwiper"
                  >
                    {productTypeData
                      ?.sort((a, b) => b.id - a.id)
                      ?.map((product, index) => {
                        return (
                          <SwiperSlide key={index}>
                            <div className="item">
                              <div className="pc">
                                <LazyLoad><img src={product?.image} alt="img" /></LazyLoad>
                              </div>
                              <div className="grad"></div>
                              <div className="tx">
                                <div className="t1">{product?.display_name}</div>
                                <div
                                  className="t2"
                                  dangerouslySetInnerHTML={{
                                    __html: product.short_desc,
                                  }}
                                />
                                <Link className="lk" to={`/${product?.slug}`}>
                                  Read more
                                </Link>
                              </div>
                            </div>
                          </SwiperSlide>
                        );
                      })}
                  </Swiper>
                </div>
              </div>
            </section>

            <section className="hp_sec4">
              <div className="container">
                <div className="title">
                  <h2>
                    Happy-<span>Monials!</span>
                  </h2>
                  <h3>Watch how Whistle has transformed smiles</h3>
                </div>
                <div className="swiper-container-wrapper">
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
                        slidesPerView: 2.5,
                        spaceBetween: 20,
                      },
                      980: {
                        slidesPerView: 3.5,
                        spaceBetween: 30,
                      },
                    }}
                    className="mySwiper"
                  >
                    {thirdGallery?.map((data) => (
                      <SwiperSlide key={data.id}>
                        <div className="item">
                          <div className="pc">
                            <LazyLoad>
                              <img src={data?.mobile_img_url} alt={data?.title}   loading="lazy"
                                  width="420" 
                                  height="420" 
                                  style={{ maxWidth: '100%', height: 'auto' }} 
                              />
                            </LazyLoad>
                          </div>
                          <div className="grad">
                            <LazyLoad><img src="images/grad.png" alt="img"/></LazyLoad>
                          </div>
                          <div
                            className="play"
                            onClick={() => openPopupVideo(data?.image_url)}
                          >
                            <LazyLoad><img src="images/btn_play.svg" alt="img"/></LazyLoad>
                          </div>
                          <div className="tx">
                            <div>{data?.title}</div>
                            <div>{data?.description}</div>
                          </div>
                        </div>
                      </SwiperSlide>
                    ))}
                  </Swiper>
                </div>
              </div>
            </section>

            <section className="hp_sec5">
              <div className="container">
                <div className="title">
                  <h2>
                    <span>Blogs</span>
                  </h2>
                  <h3>
                    Your 101 on all things good oral care and a great smile
                  </h3>
                </div>
                <div className="swiper-container-wrapper">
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
                        slidesPerView: 2.5,
                        spaceBetween: 20,
                      },
                      980: {
                        slidesPerView: 3,
                        spaceBetween: 45,
                      },
                    }}
                    className="mySwiper"
                  >
                    {blog?.map((b, index) => {
                      return (
                        <SwiperSlide key={index}>
                          <div className="item">
                            <div className="pc">
                              <LazyLoad><img src={b?.image} alt={b?.image_alt_text} /></LazyLoad>
                              
                            </div>
                            <div className="tx">
                              {b?.blog_title}{" "}
                              <Link to={`/blog-detail/${b?.slug}`}>
                                Read More
                              </Link>
                            </div>
                          </div>
                        </SwiperSlide>
                      );
                    })}
                  </Swiper>
                </div>
                <div className="lk">
                  <Link className="btn_1" to="/blog">
                    View All Blogs
                  </Link>
                </div>
              </div>
            </section>
          </div>
        </>
      )}
      {bookingPopupVisible && (
        <BookingScanPopup
          isOpen={bookingPopupVisible} 
          onClose={() => setBookingPopupVisible(false)} 
        />
      )}
      <Footer />
      </Suspense>
    </>
  );
};

export default Home;
