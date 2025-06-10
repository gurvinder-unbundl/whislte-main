import React from "react";
import Header from "./layouts/Header.js";
import Footer from "./layouts/Footer.js";
import MetaTagRobot from "./MetaTagRobot.js";

export default function Congratulation() {
  return (
    <>
      <Header />
      <MetaTagRobot noIndex={true} noFollow={true} />
      <div class="thank">
        <section class="section sec1">
          <div class="container">
            <div class="lt">
              <img src="images/smiley-face.png" alt="smiley-face-img" />
            </div>
            <div class="rt">
              <div class="title center">
                <h1>
                  <span>Congratulations!</span>
                </h1>
                <div class="tx">
                  on unlocking the free orthodontic consultation!
                </div>
                <div class="tx2">
                  India's best Orthodontists from <br />
                  <span>Clove Dental</span> will contact you soon
                </div>
                <div class="tx3">
                  Please keep your mobile phone charged <br />
                  and handy for a Video Consult.
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
      <Footer />
    </>
  );
}
