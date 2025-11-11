import React from "react";

const About = () => {
  return (
    <>
      {/* <!-- About Us Section Start --> */}
      <div class="about-us">
        <div class="container">
          <div class="row">
            <div class="col-xl-4">
              {/* <!-- About Image Box Start --> */}
              <div class="about-image-box">
                {/* <!-- Section Sub Title Start --> */}
                <div class="section-sub-title">
                  <h3 class="wow fadeInUp">About Our Company</h3>
                </div>
                {/* <!-- Section Sub Title End -->                        <!-- About Image Start --> */}
                <div class="about-us-image">
                  <figure
                    class="image-anime reveal"
                    style={{
                      opacity: 1,
                      visibility: "inherit",
                      translate: "none",
                      rotate: "none",
                      scale: "none",
                    }}
                  >
                    <img src="about-us-image.jpg" alt="" />
                  </figure>
                </div>
                {/* <!-- About Image End --> */}
              </div>
              {/* <!-- About Image Box End -->            */}
            </div>
            <div class="col-xl-8">
              {/* <!-- About Content Start --> */}
              <div class="about-us-content">
                {/* <!-- Section Title Start --> */}
                <div class="section-title">
                  <h2 class="text-effect" data-cursor="-opaque">
                    Delivering end to end cybersecurity that not only protect
                    against today's threats but also prepare businesses for the
                    challenges of tomorrow
                  </h2>
                  <p class="wow fadeInUp">
                    We go beyond traditional protection by offering proactive,
                    adaptive, and scalable cybersecurity solutions. Our mission
                    is to shield your organization from today's cyber risks
                    while building the resilience needed to face tomorrow's
                    challenges.
                  </p>
                  <p class="wow fadeInUp" data-wow-delay="0.2s">
                    With expert guidance, advanced technology, and 24/7
                    monitoring, we ensure your business operates with confidence
                    in an ever-changing digital world. We combine proactive
                    defense, strategic planning, and real-time monitoring to
                    ensure that your digital assets remain secure today and
                    ready for the future.
                  </p>
                </div>
                {/* <!-- Section Title End -->                        <!-- About Review Box Start --> */}
                <div class="about-us-body wow fadeInUp" data-wow-delay="0.4s">
                  {/* <!-- About Review Box Start --> */}
                  <div class="about-review-box">
                    <div class="about-client-box">
                      {/* <!-- Satisfy Client Images Start --> */}
                      <div class="satisfy-client-images">
                        <div class="satisfy-client-image">
                          <figure class="image-anime">
                            <img src="author-1.jpg" alt="" />
                          </figure>
                        </div>
                        <div class="satisfy-client-image">
                          <figure class="image-anime">
                            <img src="author-2.jpg" alt="" />
                          </figure>
                        </div>
                        <div class="satisfy-client-image">
                          <figure class="image-anime">
                            <img src="author-3.jpg" alt="" />
                          </figure>
                        </div>
                        <div class="satisfy-client-image">
                          <figure class="image-anime">
                            <img src="author-4.jpg" alt="" />
                          </figure>
                        </div>
                        <div class="satisfy-client-image">
                          <figure class="image-anime">
                            <img src="author-5.jpg" alt="" />
                          </figure>
                        </div>
                      </div>
                      {/* <!-- Satisfy Client Images End -->                                    <!-- About Client Content Start --> */}
                      <div class="about-client-content">
                        <p>
                          Our experts combine advanced technology with years
                        </p>
                      </div>
                      {/* <!-- About Client Content End --> */}
                      {/* </div>                                <!-- About Google Review Box Start --> */}
                      <div class="about-google-review-box">
                        {/* <!-- About Google Review Start --> */}
                        <div class="about-google-review">
                          <div class="about-google-review-header">
                            <div class="icon-box">
                              <img src="icon-google.svg" alt="" />
                            </div>
                            <div class="about-google-review-content">
                              <p>Google Reviews</p>
                            </div>
                          </div>
                          <div class="google-review-content">
                            <i class="fa-solid fa-star"></i>
                            <i class="fa-solid fa-star"></i>
                            <i class="fa-solid fa-star"></i>
                            <i class="fa-solid fa-star"></i>
                            <i class="fa-solid fa-star"></i>
                            <p>
                              (<span class="counter">4.9</span>)
                            </p>
                          </div>
                        </div>
                        {/* <!-- About Google Review End -->                                    <!-- About Author Content Start --> */}
                        <div class="about-author-content">
                          <h3>Ronald Richards</h3>
                          <p>CEO & Founder</p>
                        </div>
                        {/* <!-- About Author Content End --> */}
                      </div>
                      {/* <!-- About Google Review Box End --> */}
                    </div>
                    {/* <!-- About Review Box End -->                            <!-- About Circle Start --> */}
                    <div class="about-us-circle">
                      <a href="about.html">
                        <img src="about-us-circle.svg" alt="" />
                      </a>
                    </div>
                    {/* <!-- About Circle End --> */}
                  </div>
                  {/* <!-- About Review Box End --> */}
                </div>
                {/* <!-- About Content End --> */}
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* <!-- About Us Section End -->  */}
    </>
  );
};

export default About;
