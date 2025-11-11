import React from "react";

const Testimonial = () => {
  return (
    <>
      <div class="our-testimonials dark-section parallaxie">
        <div class="container">
          <div class="row">
            <div class="col-xl-5 col-lg-6">
              {/* <!-- Testimonial Content Start --> */}
              <div class="our-testimonial-content">
                {/* <!-- Section Title Start --> */}
                <div class="section-title">
                  <h3 class="wow fadeInUp">Our Testimonials</h3>
                  <h2 class="text-anime-style-2" data-cursor="-opaque">
                    What our clients say about staying{" "}
                    <span>secure with us</span>
                  </h2>
                  <p class="wow fadeInUp" data-wow-delay="0.2s">
                    Discover how our trusted cybersecurity solutions have
                    empowered businesses to operate with confidence.
                  </p>
                </div>
                {/* <!-- Section Title End --> */}

                {/* <!-- Testimonial Button Start --> */}
                <div class="testimonial-btn wow fadeInUp" data-wow-delay="0.4s">
                  <a
                    href="testimonials.html"
                    class="btn-default btn-highlighted"
                  >
                    View All Reviews
                  </a>
                </div>
                {/* <!-- Testimonial Button End --> */}
                {/* <!-- Testimonial Google Review Start --> */}
                <div
                  class="testimonial-google-review wow fadeInUp"
                  data-wow-delay="0.6s"
                >
                  {/* <!-- About Google Review Header Start --> */}
                  <div class="about-google-review-header">
                    <div class="icon-box">
                      <img src="icon-google.svg" alt="" />
                    </div>
                    <div class="about-google-review-content">
                      <p>Google Reviews</p>
                    </div>
                  </div>
                  {/* <!-- About Google Review Header End --> */}
                  {/* <!-- Google Rating Content Start --> */}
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
                  {/* <!-- Google Rating Content End --> */}
                </div>
                {/* <!-- Testimonial Google Review End --> */}
              </div>
              {/* <!-- Testimonial Content End --> */}
            </div>
            <div class="col-xl-7 col-lg-6">
              {/* <!-- Testimonial Slider Start --> */}
              <div class="testimonial-slider">
                <div class="swiper">
                  <div class="swiper-wrapper" data-cursor-text="Drag">
                    {/* <!-- Testimonial Slide Start --> */}
                    <div class="swiper-slide">
                      <div class="testimonial-item">
                        <div class="testimonial-header">
                          <div class="testimonial-logo">
                            <img src="testimonial-company-logo-1.svg" alt="" />
                          </div>
                          <div class="testimonial-quote">
                            <img src="testimonial-quote.svg" alt="" />
                          </div>
                        </div>
                        <div class="testimonial-body">
                          <div class="testimonial-content">
                            <p>
                              “Partnering with this cybersecurity team has
                              completely transformed the way we protect our
                              digital assets. Their proactive monitoring,
                              advanced threat detection, and immediate response
                              to incidents have given our entire organization a
                              level of confidence we never had before. We now
                              operate without fear of breaches.”
                            </p>
                          </div>
                          <div class="testimonial-author-content">
                            <h3>Darlene Robertson</h3>
                            <p>CEO & Founder</p>
                          </div>
                        </div>
                      </div>
                    </div>
                    {/* <!-- Testimonial Slide End --> */}
                    {/* <!-- Testimonial Slide Start --> */}
                    <div class="swiper-slide">
                      <div class="testimonial-item">
                        <div class="testimonial-header">
                          <div class="testimonial-logo">
                            <img src="testimonial-company-logo-2.svg" alt="" />
                          </div>
                          <div class="testimonial-quote">
                            <img src="testimonial-quote.svg" alt="" />
                          </div>
                        </div>
                        <div class="testimonial-body">
                          <div class="testimonial-content">
                            <p>
                              “Partnering with this cybersecurity team has
                              completely transformed the way we protect our
                              digital assets. Their proactive monitoring,
                              advanced threat detection, and immediate response
                              to incidents have given our entire organization a
                              level of confidence we never had before. We now
                              operate without fear of breaches.”
                            </p>
                          </div>
                          <div class="testimonial-author-content">
                            <h3>John Carter</h3>
                            <p>CTO, FinSecure Ltd.</p>
                          </div>
                        </div>
                      </div>
                    </div>
                    {/* <!-- Testimonial Slide End --> */}
                  </div>
                  {/* <!-- Testimonial Slider Button Start --> */}
                  <div class="testimonial-slider-btn">
                    <div class="testimonial-button-prev"></div>
                    <div class="testimonial-button-next"></div>
                  </div>
                  {/* <!-- Testimonial Slider Button End --> */}
                </div>
              </div>
              {/* <!-- Testimonial Slider End --> */}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Testimonial;
