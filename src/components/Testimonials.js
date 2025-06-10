import React from "react";
import Header from "./layouts/Header.js";
import Footer from "./layouts/Footer.js";


export default function Testimonials(){
    return (
      <>
        <Header />

        {/* <div class="popup_video">
          <div class="dv">
            <div class="cl">
              <img src="images/btn_close.svg" />
            </div>
          </div>
        </div> */}

        <div class="pgMedia">
          <section class="topbanner">
            <div class="pc">
              <img src="images/banner_testimonials.jpg" alt="img"/>
            </div>
            <div class="container">
              <div class="tx">Testimonials</div>
            </div>
          </section>

          <section class="breadcrumbs">
            <div class="container clearfix">
              <div class="dv">
                <a href="javascript:;">Home</a>
              </div>
              <div class="dv">Testimonials</div>
            </div>
          </section>

          <section class="section sec3">
            <div class="container">
              <div class="title">
                <h2>
                  A picture is worth a thousand words, and a <br />
                  smile transformation—worth millions
                </h2>
              </div>
              <div class="lks">
                <a href="javascript:;" class="active">
                  Aligners & Braces
                </a>
                <a href="javascript:;">Dental Implants</a>
                <a href="javascript:;">Root Canal Treatment / RCT</a>
                <a href="javascript:;">General Dentistry</a>
                <a href="javascript:;">Crowns & Bridges</a>
                <a href="javascript:;">Kids Dentistry</a>
              </div>
              <div class="grd">
                <div class="item">
                  <div class="dv">
                    <div class="pc">
                      <img src="images/pic_media.jpg" alt="img"/>
                    </div>
                    <div class="play">
                      <img src="images/ic_play3.svg" alt="img" />
                    </div>
                  </div>
                  <div class="tx">Priya Sharma</div>
                  <div class="tx2">Mystic Meadows</div>
                  <div class="tx3">Happy Smiler</div>
                </div>
                <div class="item">
                  <div class="dv">
                    <div class="pc">
                      <img src="images/pic_media.jpg" alt="img"/>
                    </div>
                    <div class="play">
                      <img src="images/ic_play3.svg" alt="img"/>
                    </div>
                  </div>
                  <div class="tx">Priya Sharma</div>
                  <div class="tx2">Mystic Meadows</div>
                  <div class="tx3">Happy Smiler</div>
                </div>
                <div class="item">
                  <div class="dv">
                    <div class="pc">
                      <img src="images/pic_media.jpg" alt="img"/>
                    </div>
                    <div class="play">
                      <img src="images/ic_play3.svg" alt="img"/>
                    </div>
                  </div>
                  <div class="tx">Priya Sharma</div>
                  <div class="tx2">Mystic Meadows</div>
                  <div class="tx3">Happy Smiler</div>
                </div>
                <div class="item">
                  <div class="dv">
                    <div class="pc">
                      <img src="images/pic_media.jpg" alt="img"/>
                    </div>
                    <div class="play">
                      <img src="images/ic_play3.svg" alt="img"/>
                    </div>
                  </div>
                  <div class="tx">Priya Sharma</div>
                  <div class="tx2">Mystic Meadows</div>
                  <div class="tx3">Happy Smiler</div>
                </div>
                <div class="item">
                  <div class="dv">
                    <div class="pc">
                      <img src="images/pic_media.jpg" alt="img"/>
                    </div>
                    <div class="play">
                      <img src="images/ic_play3.svg" alt="img" />
                    </div>
                  </div>
                  <div class="tx">Priya Sharma</div>
                  <div class="tx2">Mystic Meadows</div>
                  <div class="tx3">Happy Smiler</div>
                </div>
                <div class="item">
                  <div class="dv">
                    <div class="pc">
                      <img src="images/pic_media.jpg" alt="img"/>
                    </div>
                    <div class="play">
                      <img src="images/ic_play3.svg" alt="img"/>
                    </div>
                  </div>
                  <div class="tx">Priya Sharma</div>
                  <div class="tx2">Mystic Meadows</div>
                  <div class="tx3">Happy Smiler</div>
                </div>
                <div class="item">
                  <div class="dv">
                    <div class="pc">
                      <img src="images/pic_media.jpg" alt="img" />
                    </div>
                    <div class="play">
                      <img src="images/ic_play3.svg" alt="img"/>
                    </div>
                  </div>
                  <div class="tx">Priya Sharma</div>
                  <div class="tx2">Mystic Meadows</div>
                  <div class="tx3">Happy Smiler</div>
                </div>
                <div class="item">
                  <div class="dv">
                    <div class="pc">
                      <img src="images/pic_media.jpg" alt="img"/>
                    </div>
                    <div class="play">
                      <img src="images/ic_play3.svg"alt="img"/>
                    </div>
                  </div>
                  <div class="tx">Priya Sharma</div>
                  <div class="tx2">Mystic Meadows</div>
                  <div class="tx3">Happy Smiler</div>
                </div>
                <div class="item">
                  <div class="dv">
                    <div class="pc">
                      <img src="images/pic_media.jpg" alt="img"/>
                    </div>
                    <div class="play">
                      <img src="images/ic_play3.svg"  alt="img"/>
                    </div>
                  </div>
                  <div class="tx">Priya Sharma</div>
                  <div class="tx2">Mystic Meadows</div>
                  <div class="tx3">Happy Smiler</div>
                </div>
              </div>
            </div>
          </section>
        </div>

        <Footer />
      </>
    );
}