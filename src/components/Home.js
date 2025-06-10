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
import { useConfig } from "./ConfigContext.js";


const Header = React.lazy(() => import("./layouts/Header.js"));
const Footer = React.lazy(() => import("./layouts/Footer.js"));
const Loading = React.lazy(() => import("./Loading.js"));
const BookingScanPopup = React.lazy(() => import("./BookingScanPopup.js"));
const MetaTags = React.lazy(() => import("./MetaTags.js"));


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
    const handleResize = () => setWindowWidth(window.innerWidth);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    const timer = setTimeout(() =>setBookingPopupVisible(true), 10000); 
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

      const cmsData = cmsResponse.data.data.filter((item) => item.slug === "home-page");
      const blogData = blogResponse?.data?.data;
      const galleryData = galleryResponse?.data?.data;
      const beforeAfter = beforeAfterDataResponse?.data?.data;

      const firstGalleryData = galleryData?.filter((item) => item.gallery_category_id === 1);
      const secondGalleryData = galleryData?.filter((item) => item.gallery_category_id === 2);
      const thirdGalleryData = galleryData?.filter((item) => item.gallery_category_id === 32);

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
    const { image_url, mobile_img_url, img_title,img_alt_text,title } = data;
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

    useEffect(() => {
      // Create a preload link element
      const link = document.createElement('link');
      link.rel = 'preload';
      link.as = 'image';
      link.href = updatedSrc;
      
      // Append it to the head
      document.head.appendChild(link);
      
      // Clean up
      return () => {
        document.head.removeChild(link);
      };
    }, [updatedSrc]);

    return (
      <Suspense fallback={()=><div></div>}>
      <div className="item">
        <div className="pc">
        <LazyLoad height={420} offset={100}>
          <img
            src={updatedSrc}
            alt={img_alt_text}
            title={img_title}
            loading="lazy"
            width="420"
            height="420"
            style={{ maxWidth: '100%', height: 'auto' }} 
            srcSet={`${updatedSrc}?w=320 320w, ${updatedSrc}?w=480 480w, ${updatedSrc}?w=768 768w, ${updatedSrc}?w=1024 1024w`}
            sizes="(max-width: 480px) 320px, (max-width: 768px) 480px, (max-width: 1024px) 768px, 1024px"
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
          .catch((error) => {
            console.error("Video playback failed: ", error.message);
          });
      }
    };

    videoRef.current?.addEventListener("canplaythrough", handleCanPlayThrough);

    return () => {
      videoRef.current?.removeEventListener("canplaythrough",handleCanPlayThrough);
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

  const currentPageUrl = window.location.href;

  return (
    <>
    <Suspense fallback={<div></div>}>
      <MetaTags
        title={cms[0]?.meta_tag_title}
        description={cms[0]?.meta_tag_description}
        keywords={cms[0]?.meta_tag_keyword}
        url={currentPageUrl}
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
                  <LazyLoad height={50} offset={100}>
                    <img
                      src="images/btn_close.svg"
                      alt="close-img"
                      width="50"
                      height="50"
                      style={{ display: 'block', maxWidth: '100%', height: 'auto' }}
                    />
                  </LazyLoad>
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
                       <Link to={data.img_url}>
                        <BannerSlide data={data} />
                        </Link>
                    </SwiperSlide>
                  ))}
                </Swiper>
              </section>
            )}

            <section className="hp_sec1">
              <div className="container">
                <div className="title">
                  <h1
                  dangerouslySetInnerHTML={{ __html: cms[0]?.hedding1 }}
                  />
                  <h3> {cms[0]?.subhedding1}</h3>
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
                                {/* <LazyLoad><img src={slide?.before_img} alt={slide?.before_img_alt_text} title={slide?.before_img_title}/></LazyLoad> */}
                                <LazyLoad height={300} offset={100}>
                                  <img
                                    src={slide?.before_img}
                                    alt={slide?.before_img_alt_text}
                                    title={slide?.before_img_title}
                                    width="600" // Adjust based on actual image dimensions
                                    height="400" // Adjust based on actual image dimensions
                                    style={{ display: 'block', maxWidth: '100%', height: 'auto' }} // Ensure responsiveness
                                    loading="lazy" // Optional: Use browser's built-in lazy loading
                                  />
                                </LazyLoad>
                                <div className="lbl">Before</div>
                              </div>
                              <div className="pc pc2">
                               {/* <LazyLoad><img src={slide?.after_img}  alt={slide?.after_img_alt_text} title={slide?.after_img_title}/></LazyLoad>  */}
                               <LazyLoad height={300} offset={100}>
                                  <img
                                    src={slide?.after_img}
                                    alt={slide?.after_img_alt_text}
                                    title={slide?.after_img_title}
                                    width="600"
                                    height="400" 
                                    style={{ display: 'block', maxWidth: '100%', height: 'auto' }}
                                    loading="lazy"
                                  />
                                </LazyLoad>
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
                  <h2
                  dangerouslySetInnerHTML={{ __html: cms[0]?.hedding2 }}
                  />
                  <h3> {cms[0]?.subhedding2}</h3>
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
                              {/* <LazyLoad><img src={data?.image_url} alt={data?.img_alt_text} title={data?.img_title} /></LazyLoad> */}
                              <LazyLoad height={300} offset={100}>
                                <img
                                  src={data?.image_url}
                                  alt={data?.img_alt_text || 'Image description not available'} 
                                  title={data?.img_title || 'Image title not available'}
                                  width="600"
                                  height="400"
                                  style={{ display: 'block', maxWidth: '100%', height: 'auto' }} 
                                  loading="lazy"
                                />
                              </LazyLoad>

                            </div>
                            <div className="grad">
                              {/* <LazyLoad><img src="images/grad2.png" alt="grad-img" /></LazyLoad> */}
                              <LazyLoad height={300} offset={100}>
                                <img
                                  src="images/grad2.png"
                                  srcSet="images/grad2.png 480w, images/grad2.png 800w, images/grad2.png 1200w"
                                  sizes="(max-width: 600px) 480px, (max-width: 1200px) 800px, 1200px"
                                  alt="grad-img"
                                  style={{ display: 'block', maxWidth: '100%', height: 'auto' }}
                                  loading="lazy"
                                />
                              </LazyLoad>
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
              <div
              dangerouslySetInnerHTML={{ __html: cms[0]?.
                content
                }}
              />
            </div>

            <section className="hp_sec3">
              <div className="container">
                <div className="title">
                <h2
                  dangerouslySetInnerHTML={{ __html: cms[0]?.hedding3 }}
                  />
                  <h3> {cms[0]?.subhedding3}</h3>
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
                      ?.sort((a, b) => a.id - b.id)
                      ?.map((product, index) => {
                        return (
                          <SwiperSlide key={index}>
                            <div className="item">
                              <div className="pc">
                                {/* <LazyLoad><img src={product?.image} alt={product?.img_alt_text} title={product?.img_title} /></LazyLoad> */}
                                <LazyLoad height={300} offset={100}>
                                  <img
                                    src={product?.image}
                                    alt={product?.img_alt_text || 'Default alt text'} 
                                    title={product?.img_title} 
                                    width="100%" 
                                    height="auto" 
                                    style={{ display: 'block', maxWidth: '100%', height: 'auto' }} 
                                    loading="lazy"
                                  />
                                </LazyLoad>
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
                <h2
                  dangerouslySetInnerHTML={{ __html: cms[0]?.hedding4 }}
                  />
                  <h3> {cms[0]?.subhedding4}</h3>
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
                            {/* <LazyLoad>
                              <img src={data?.mobile_img_url} alt={data?.img_alt_text} title={data?.img_title} loading="lazy"
                                  width="420" 
                                  height="420" 
                                  style={{ maxWidth: '100%', height: 'auto' }} 
                              />
                            </LazyLoad> */}
                            <LazyLoad height={420} offset={100}>
                              <img
                                src={data?.mobile_img_url}
                                alt={data?.img_alt_text || 'Default alt text'} 
                                title={data?.img_title} 
                                width="420"
                                height="420"
                                style={{ display: 'block', maxWidth: '100%', height: 'auto' }} 
                                loading="lazy"
                              />
                            </LazyLoad>
                          </div>
                          <div className="grad">
                            {/* <LazyLoad><img src="images/grad.png" alt="grad-img"/></LazyLoad> */}
                            <LazyLoad height={300} offset={100}>
                                <img
                                  src="images/grad.png"
                                  srcSet="images/grad.png 480w, images/grad.png 800w, images/grad.png 1200w"
                                  sizes="(max-width: 600px) 480px, (max-width: 1200px) 800px, 1200px"
                                  alt="grad-img"
                                  style={{ display: 'block', maxWidth: '100%', height: 'auto' }}
                                  loading="lazy"
                                />
                              </LazyLoad>
                          </div>
                          <div
                            className="play"
                            onClick={() => openPopupVideo(data?.image_url)}
                          >
                            {/* <LazyLoad><img src="images/btn_play.svg" alt="btn-play-img"/></LazyLoad> */}
                            <LazyLoad height={50} offset={100}>
                              <img
                                src="images/btn_play.svg"
                                alt="btn-play-img"
                                width="50"
                                height="50"
                                style={{ display: 'block', maxWidth: '100%', height: 'auto' }}
                              />
                            </LazyLoad>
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
                <h2
                  dangerouslySetInnerHTML={{ __html: cms[0]?.hedding5 }}
                  />
                  <h3> {cms[0]?.subhedding5}</h3>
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
                            <a href={`/blog/${b?.type_name.toLowerCase()}/${b?.slug}`}>
                              {/* <LazyLoad>
                                <img 
                                  src={b?.image} 
                                  alt={b?.image_alt_text} 
                                  title={b?.meta_tag_title ? b.meta_tag_title : 'Default title'} />
                              </LazyLoad> */}
                              <LazyLoad height={420} offset={100}>
                                <img
                                  src={b?.image}
                                  alt={b?.image_alt_text || 'Default alt text'}
                                  title={b?.meta_tag_title || 'Default title'}
                                  width="420"
                                  height="auto"
                                  style={{ display: 'block', maxWidth: '100%', height: 'auto' }}
                                  loading="lazy" 
                                />
                              </LazyLoad>
                            </a>
                            </div>
                            <div className="tx">
                              {b?.blog_title}{" "}
                              <Link to={`/blog/${b?.type_name.toLowerCase()}/${b?.slug}`}>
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
