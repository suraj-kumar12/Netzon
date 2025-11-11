import React from "react";

const Faq = () => {
  return (
    <>
      <div class="our-faqs">
        <div class="container">
          <div class="row">
            <div class="col-xl-5">
              {/* <!-- Our Faqs Content Start --> */}
              <div class="our-faqs-content">
                {/* <!-- Section Title Start --> */}
                <div class="section-title">
                  <h3 class="wow fadeInUp">Frequently Asked Questions</h3>
                  <h2 class="text-anime-style-2" data-cursor="-opaque">
                    Everything you want to <span>know cybersecurity</span>
                  </h2>
                  <p class="wow fadeInUp" data-wow-delay="0.2s">
                    From service details to protection strategies, we provide
                    clear explanations to help you make informed decisions.
                  </p>
                </div>
                {/* <!-- Section Title End --> */}

                {/* <!-- Faq Button Start --> */}
                <div class="faq-btn wow fadeInUp" data-wow-delay="0.4s">
                  <a href="faqs.html" class="btn-default">
                    View all FAQs
                  </a>
                </div>
                {/* <!-- Faq Button End --> */}
              </div>
              {/* <!-- Our Faqs Content End --> */}
            </div>
            <div class="col-xl-7">
              {/* <!-- FAQ Accordion Start --> */}
              <div class="faq-accordion" id="accordion">
                {/* <!-- FAQ Item Start --> */}
                <div class="accordion-item wow fadeInUp">
                  <h2 class="accordion-header" id="heading1">
                    <button
                      class="accordion-button collapsed"
                      type="button"
                      data-bs-toggle="collapse"
                      data-bs-target="#collapse1"
                      aria-expanded="false"
                      aria-controls="collapse1"
                    >
                      Q1: Why is cybersecurity important for my business?
                    </button>
                  </h2>
                  <div
                    id="collapse1"
                    class="accordion-collapse collapse"
                    aria-labelledby="heading1"
                    data-bs-parent="#accordion"
                  >
                    <div class="accordion-body">
                      <p>
                        We work with business across various industr including
                        finance, healthcare, e-commerce, and technology,
                        tailoring solutions to meet each sector's unique
                        security needs.
                      </p>
                    </div>
                  </div>
                </div>
                {/* <!-- FAQ Item End --> */}
                {/* <!-- FAQ Item Start --> */}
                <div class="accordion-item wow fadeInUp" data-wow-delay="0.2s">
                  <h2 class="accordion-header" id="heading2">
                    <button
                      class="accordion-button"
                      type="button"
                      data-bs-toggle="collapse"
                      data-bs-target="#collapse2"
                      aria-expanded="true"
                      aria-controls="collapse2"
                    >
                      Q2: What industries do you provide cybersecurity services
                      for?
                    </button>
                  </h2>
                  <div
                    id="collapse2"
                    class="accordion-collapse collapse show"
                    aria-labelledby="heading2"
                    data-bs-parent="#accordion"
                  >
                    <div class="accordion-body">
                      <p>
                        We work with business across various industr including
                        finance, healthcare, e-commerce, and technology,
                        tailoring solutions to meet each sector's unique
                        security needs.
                      </p>
                    </div>
                  </div>
                </div>
                {/* <!-- FAQ Item End --> */}
                {/* <!-- FAQ Item Start --> */}
                <div class="accordion-item wow fadeInUp" data-wow-delay="0.4s">
                  <h2 class="accordion-header" id="heading3">
                    <button
                      class="accordion-button collapsed"
                      type="button"
                      data-bs-toggle="collapse"
                      data-bs-target="#collapse3"
                      aria-expanded="false"
                      aria-controls="collapse3"
                    >
                      Q3: Do small businesses really need cybersecurity?
                    </button>
                  </h2>
                  <div
                    id="collapse3"
                    class="accordion-collapse collapse"
                    aria-labelledby="heading3"
                    data-bs-parent="#accordion"
                  >
                    <div class="accordion-body">
                      <p>
                        We work with business across various industr including
                        finance, healthcare, e-commerce, and technology,
                        tailoring solutions to meet each sector's unique
                        security needs.
                      </p>
                    </div>
                  </div>
                </div>
                {/* <!-- FAQ Item End --> */}
                {/* <!-- FAQ Item Start --> */}
                <div class="accordion-item wow fadeInUp" data-wow-delay="0.6s">
                  <h2 class="accordion-header" id="heading4">
                    <button
                      class="accordion-button collapsed"
                      type="button"
                      data-bs-toggle="collapse"
                      data-bs-target="#collapse4"
                      aria-expanded="false"
                      aria-controls="collapse4"
                    >
                      Q4: How quickly can you respond to a cyber threat?
                    </button>
                  </h2>
                  <div
                    id="collapse4"
                    class="accordion-collapse collapse"
                    aria-labelledby="heading4"
                    data-bs-parent="#accordion"
                  >
                    <div class="accordion-body">
                      <p>
                        We work with business across various industr including
                        finance, healthcare, e-commerce, and technology,
                        tailoring solutions to meet each sector's unique
                        security needs.
                      </p>
                    </div>
                  </div>
                </div>
                {/* <!-- FAQ Item End --> */}

                {/* <!-- FAQ Item Start --> */}
                <div class="accordion-item wow fadeInUp" data-wow-delay="0.8s">
                  <h2 class="accordion-header" id="heading5">
                    <button
                      class="accordion-button collapsed"
                      type="button"
                      data-bs-toggle="collapse"
                      data-bs-target="#collapse5"
                      aria-expanded="false"
                      aria-controls="collapse5"
                    >
                      Q5: Is your solution customizable for my industry?
                    </button>
                  </h2>
                  <div
                    id="collapse5"
                    class="accordion-collapse collapse"
                    aria-labelledby="heading5"
                    data-bs-parent="#accordion"
                  >
                    <div class="accordion-body">
                      <p>
                        We work with business across various industr including
                        finance, healthcare, e-commerce, and technology,
                        tailoring solutions to meet each sector's unique
                        security needs.
                      </p>
                    </div>
                  </div>
                </div>
                {/* <!-- FAQ Item End --> */}
              </div>
              {/* <!-- FAQ Accordion End --> */}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Faq;
