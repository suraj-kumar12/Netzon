import React from "react";

const index = () => {
  return (
    <>
      <div class="intro-video dark-section parallaxie">
        <div class="container">
          <div class="row">
            <div class="col-lg-12">
              {/* <!-- Intro Video Box Start --> */}
              <div class="intro-video-box">
                {/* <!-- Our Video Circle Start --> */}
                <div class="our-video-circle">
                  <a
                    href="https://www.youtube.com/watch?v=Y-x0efG1seA"
                    class="popup-video"
                    data-cursor-text="Play"
                  >
                    <img src="our-video-circle.svg" alt="" />
                  </a>
                </div>
                {/* <!-- Our Video Circle End --> */}
                {/* <!-- Section Title Start --> */}
                <div class="section-title section-title-center">
                  <h2 class="text-anime-style-2" data-cursor="-opaque">
                    A journey built on trust, innovation, and
                    <span>unwavering security</span>
                  </h2>
                </div>
                {/* <!-- Section Title End --> */}
                {/* <!-- Intro Video List Start --> */}
                <div
                  class="intro-video-list wow fadeInUp"
                  data-wow-delay="0.2s"
                >
                  <ul>
                    <li>From a Bold Vision to a Trusted Reality</li>
                    <li>Evolving With the Digital Landscape</li>
                    <li>Built on Trust, Innovation and Partnership</li>
                  </ul>
                </div>
                {/* <!-- Intro Video List End --> */}
              </div>
              {/* <!-- Intro Video Box End --> */}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default index;
