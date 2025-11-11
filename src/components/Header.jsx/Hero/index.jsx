import React from "react";

const index = () => {
  return (
    <>
      <div class="hero hero-bg-image dark-section parallaxie">
        <div class="container">
          <div class="row">
            <div class="col-xl-7 col-lg-10">
              <div class="hero-box">
                {/* <!-- Hero Content Start --> */}
                <div class="hero-content">
                  {/* <!-- Section Title Start --> */}
                  <div class="section-title">
                    <h3 class="wow fadeInUp">
                      <span>New!</span> Guardians of Your Digital World
                    </h3>
                    <h1 class="text-anime-style-2" data-cursor="-opaque">
                      Powerful, scalable & intelligent security solutions that
                      adapt <span>to new threats</span>
                    </h1>
                    <p class="wow fadeInUp" data-wow-delay="0.2s">
                      Our experts combine advanced technology with years of
                      experience to deliver end-to-end protection, ensuring your
                      business runs securely and without interruption.
                    </p>
                  </div>
                  {/* <!-- Section Title End --> */}

                  <div class="hero-body wow fadeInUp" data-wow-delay="0.4s">
                    {/* <!-- Hero Button Start --> */}
                    <div class="hero-btn">
                      <a
                        href="contact.html"
                        class="btn-default btn-highlighted"
                      >
                        Get Started Now
                      </a>
                    </div>
                    {/* <!-- Hero Button End --> */}

                    {/* <!-- Video Play Button Start --> */}
                    <div class="video-play-button">
                      <a
                        href="https://www.youtube.com/watch?v=Y-x0efG1seA"
                        class="popup-video"
                        data-cursor-text="Play"
                      >
                        <i class="fa-solid fa-play"></i>
                      </a>
                      <p>Watch Our Video</p>
                    </div>
                    {/* <!-- Video Play Button End --> */}
                  </div>
                </div>
                {/* <!-- Hero Content End --> */}
              </div>
              {/* <!-- Hero Box End --> */}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default index;
