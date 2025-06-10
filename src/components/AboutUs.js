import React, { useEffect, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";

import "swiper/css";
import "swiper/css/effect-fade";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "swiper/css/autoplay";
import { EffectFade, Navigation, Pagination, Autoplay } from "swiper/modules";
import Header from "./layouts/Header.js";
import Footer from "./layouts/Footer.js";
import Loading from "./Loading.js";
import axios from "axios";
// import useDocumentMeta from './useDocumentMeta';
// import useDocumentTitle from './useDocumentTitle';
import MetaTags from "./MetaTags.js";
import DynamicWebPageSchema from "./Schema/DynamicWebpageSchema.js";

const AboutUs = () => {
  const [windowWidth, setWindowWidth] = useState(window.innerWidth);
  const [aboutUs, setAboutUs] = useState([]);
  const [loading, setLoading] = useState(true);

  const [firstGallery, setFirstGallery] = useState([]);
  const [secondGallery, setSecondGallery] = useState([]);
  const [thirdGallery, setThirdGallery] = useState([]);
  const [fourthGallery, setFourthGallery] = useState([]);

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
    const title = "About banner";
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

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      await Promise.all([getCmsData(), getGalleryData()]);
    } catch (e) {
      console.log(e.message);
    } finally {
      setLoading(false);
    }
  };

  const getCmsData = async () => {
    const result = await axios.get(`${process.env.REACT_APP_API_URL}cms`);
    const data = result.data.data.filter((item) => item.slug === "about-us");
    setAboutUs(data);
  };

  const getGalleryData = async () => {
    const result = await axios.get(`${process.env.REACT_APP_API_URL}gallery`);
    const data = result.data.data;

    const firstGallery = data.filter((item) => item.id === 30);
    const secondGallery = data.filter(
      (item) => item.gallery_category_id === 33
    );
    const thirdGallery = data.filter((item) => item.gallery_category_id === 4);
    const fourthGallery = data.filter((item) => item.gallery_category_id === 5);

    await Promise.all([
      setFirstGallery(firstGallery),
      setSecondGallery(secondGallery),
      setThirdGallery(thirdGallery),
      setFourthGallery(fourthGallery),
    ]);
  };

  useEffect(() => {
    const handleMouseOver = (event) => {
      const target = event.target;
      if (target.closest(".pgAbout .sec5 .item") && window.innerWidth > 980) {
        const item = target.closest(".pgAbout .sec5 .item");
        const targHeight = item.querySelector(".t2 div").offsetHeight;

        // Apply CSS transitions for animation
        item.querySelector(".t2").style.transition =
          "height 0.5s ease-out, margin-top 0.5s ease-out";
        item.querySelector(".dv .bg").style.transition =
          "opacity 0.5s ease-out";

        item.querySelector(".t2").style.height = targHeight + "px";
        item.querySelector(".t2").style.marginTop = "20px";
        item.querySelector(".dv .bg").style.opacity = "1";
        item.querySelector("img").classList.add("active");
      }
    };

    const handleMouseOut = (event) => {
      const target = event.target;
      if (target.closest(".pgAbout .sec5 .item") && window.innerWidth > 980) {
        const item = target.closest(".pgAbout .sec5 .item");

        // Apply CSS transitions for animation
        item.querySelector(".t2").style.transition =
          "height 0.5s ease-out, margin-top 0.5s ease-out";
        item.querySelector(".dv .bg").style.transition =
          "opacity 0.5s ease-out";

        item.querySelector(".t2").style.height = "0";
        item.querySelector(".t2").style.marginTop = "0";
        item.querySelector(".dv .bg").style.opacity = "1";
        item.querySelector("img").classList.remove("active");
      }
    };

    document.addEventListener("mouseover", handleMouseOver);
    document.addEventListener("mouseout", handleMouseOut);

    return () => {
      document.removeEventListener("mouseover", handleMouseOver);
      document.removeEventListener("mouseout", handleMouseOut);
    };
  }, []);

  const currentPageUrl = window.location.href;

  return (
    <>
      <MetaTags
        title={aboutUs[0]?.meta_tag_title}
        description={aboutUs[0]?.meta_tag_description}
        keywords={aboutUs[0]?.meta_tag_keyword}
        url={currentPageUrl}
      />
      <Header />
      <DynamicWebPageSchema pageType="about-us" data={aboutUs[0]} />
      {loading ? (
        <Loading />
      ) : (
        <>
          <div className="pgAbout about-us">
            <section className="topbanner">
              {firstGallery.map((data, index) => (
                <BannerSlide key={index} data={data} />
              ))}

              <div className="container">
                <h1>{aboutUs[0]?.title}</h1>
              </div>
            </section>
            <section className="section sec1">
              <div className="container">
                <div className="title">
                  <h2
                    dangerouslySetInnerHTML={{ __html: firstGallery[0]?.title }}
                  />
                </div>
                <div
                  className="tx"
                  dangerouslySetInnerHTML={{
                    __html: firstGallery[0].description,
                  }}
                />
              </div>
            </section>
            {secondGallery.length > 0 && (
              <section className="section sec2">
                <div className="container">
                  <Swiper
                    pagination={{
                      clickable: true,
                    }}
                    slidesPerView={"auto"}
                    loop={false}
                    breakpoints={{
                      0: {
                        spaceBetween: 0,
                      },
                      767: {
                        spaceBetween: 16,
                      },
                      980: {
                        spaceBetween: 30,
                      },
                    }}
                    className="mySwiper"
                  >
                    <div>
                      {secondGallery.map((data) => (
                        <SwiperSlide key={data.id} style={{ width: "auto" }}>
                          <div className="item">
                            <img
                              loading="lazy"
                              src={data?.image_url}
                              alt={data?.img_alt_text}
                              title={data?.img_title}
                            />
                          </div>
                        </SwiperSlide>
                      ))}
                    </div>
                  </Swiper>
                </div>
              </section>
            )}
            {aboutUs.length > 0 && (
              <div dangerouslySetInnerHTML={{ __html: aboutUs[0].content }} />
            )}
            {thirdGallery.length > 0 && (
              <section className="section sec4">
                <div className="container">
                  <div className="title">
                    <h2
                      dangerouslySetInnerHTML={{ __html: aboutUs[0]?.hedding1 }}
                    />
                  </div>
                  <div className="tx">
                    <p
                      dangerouslySetInnerHTML={{
                        __html: aboutUs[0]?.subhedding1,
                      }}
                    />
                  </div>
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
                        spaceBetween: 16,
                      },
                      980: {
                        slidesPerView: 3,
                        spaceBetween: 40,
                      },
                    }}
                    className="mySwiper"
                  >
                    {thirdGallery.map((data) => (
                      <SwiperSlide key={data.id}>
                        <div className="item">
                          <img
                            loading="lazy"
                            src={data?.image_url}
                            alt={data?.img_alt_text}
                            title={data?.img_title}
                          />
                          <div className="dv">
                            <div className="t1 tt1">{data?.title}</div>
                            <div className="t2 tt2">{data.description}</div>
                          </div>
                        </div>
                      </SwiperSlide>
                    ))}
                  </Swiper>
                </div>
              </section>
            )}
            ;
            <section className="section sec5">
              <div className="container">
                <div className="title">
                  <h2>Values</h2>
                </div>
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
                      spaceBetween: 16,
                    },
                    980: {
                      slidesPerView: 3,
                      spaceBetween: 40,
                    },
                  }}
                  className="mySwiper"
                >
                  {fourthGallery.map((data) => (
                    <SwiperSlide key={data.id}>
                      <div className="item">
                        <img
                          loading="lazy"
                          src={data?.image_url}
                          alt={data?.img_alt_text}
                          title={data?.img_title}
                        />
                        <div className="dv">
                          <div className="bg"></div>

                          <div
                            className="t1"
                            dangerouslySetInnerHTML={{ __html: data?.title }}
                          />

                          <div className="t2">
                            <div>{data.description}</div>
                          </div>
                        </div>
                      </div>
                    </SwiperSlide>
                  ))}
                </Swiper>
              </div>
            </section>
          </div>
        </>
      )}
      <Footer />
    </>
  );
};

export default AboutUs;
