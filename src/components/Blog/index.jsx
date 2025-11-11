import React from "react";

const Blog = () => {
  return (
    <>
      <div class="our-blog">
        <div class="container">
          <div class="row section-row align-items-center">
            <div class="col-xl-7">
              {/* <!-- Section Title Start --> */}
              <div class="section-title">
                <h3 class="wow fadeInUp">latest Blogs</h3>
                <h2 class="text-anime-style-2" data-cursor="-opaque">
                  Stay updated with the latest trends, tips, and
                  <span>cybersecurity insights</span>
                </h2>
              </div>
              {/* <!-- Section Title End --> */}
            </div>
            <div class="col-xl-5">
              {/* <!-- Section Content Btn Start --> */}
              <div class="section-content-btn">
                {/* <!-- Section Title Content Start --> */}
                <div
                  class="section-title-content wow fadeInUp"
                  data-wow-delay="0.2s"
                >
                  <p>
                    Our blog delivers actionable advice, expert opinions, and
                    in-depth analysis to help your business stay protected and
                    informed.
                  </p>
                </div>
                {/* <!-- Section Title Content End --> */}
                {/* <!-- Section Btn Start --> */}
                <div class="section-btn wow fadeInUp" data-wow-delay="0.4s">
                  <a href="blog.html" class="btn-default">
                    View All Blogs
                  </a>
                </div>
                {/* <!-- Section Btn End --> */}
              </div>
              {/* <!-- Section Content Btn End --> */}
            </div>
          </div>
          <div class="row">
            <div class="col-xl-4 col-md-6">
              {/* <!-- Post Item Start --> */}
              <div class="post-item wow fadeInUp">
                {/* <!-- Post Featured Image Start--> */}
                <div class="post-featured-image">
                  <a href="blog-single.html" data-cursor-text="View">
                    <figure class="image-anime">
                      <img src="post-1.jpg" alt="" />
                    </figure>
                  </a>
                </div>
                {/* <!-- Post Featured Image End --> */}
                {/* <!-- Post Item Body Start --> */}
                <div class="post-item-body">
                  {/* <!-- Post Item Content Start --> */}
                  <div class="post-item-content">
                    <h2>
                      <a href="blog-single.html">
                        Top 10 Cybersecurity Threats Every Business Must Watch
                        Out for in 2025
                      </a>
                    </h2>
                  </div>
                  {/* <!-- Post Item Content End --> */}
                  {/* <!-- Post Item Readmore Button Start--> */}
                  <div class="post-item-btn">
                    <a href="blog-single.html" class="readmore-btn">
                      read more
                    </a>
                  </div>
                  {/* <!-- Post Item Readmore Button End--> */}
                </div>
                {/* <!-- Post Item Body End --> */}
              </div>
              {/* <!-- Post Item End --> */}
            </div>
            <div class="col-xl-4 col-md-6">
              {/* <!-- Post Item Start --> */}
              <div class="post-item wow fadeInUp" data-wow-delay="0.2s">
                {/* <!-- Post Featured Image Start--> */}
                <div class="post-featured-image">
                  <a href="blog-single.html" data-cursor-text="View">
                    <figure class="image-anime">
                      <img src="post-2.jpg" alt="" />
                    </figure>
                  </a>
                </div>
                {/* <!-- Post Featured Image End --> */}
                {/* <!-- Post Item Body Start --> */}
                <div class="post-item-body">
                  {/* <!-- Post Item Content Start --> */}
                  <div class="post-item-content">
                    <h2>
                      <a href="blog-single.html">
                        Ransomware Attack Explain Preventin Response & Recovery
                        Strategies
                      </a>
                    </h2>
                  </div>
                  {/* <!-- Post Item Content End --> */}
                  {/* <!-- Post Item Readmore Button Start--> */}
                  <div class="post-item-btn">
                    <a href="blog-single.html" class="readmore-btn">
                      read more
                    </a>
                  </div>
                  {/* <!-- Post Item Readmore Button End--> */}
                </div>
                {/* <!-- Post Item Body End --> */}
              </div>
              {/* <!-- Post Item End --> */}
            </div>
            <div class="col-xl-4 col-md-6">
              {/* <!-- Post Item Start --> */}
              <div class="post-item wow fadeInUp" data-wow-delay="0.4s">
                {/* <!-- Post Featured Image Start--> */}
                <div class="post-featured-image">
                  <a href="blog-single.html" data-cursor-text="View">
                    <figure class="image-anime">
                      <img src="post-3.jpg" alt="" />
                    </figure>
                  </a>
                </div>
                {/* <!-- Post Featured Image End --> */}
                {/* <!-- Post Item Body Start --> */}
                <div class="post-item-body">
                  {/* <!-- Post Item Content Start --> */}
                  <div class="post-item-content">
                    <h2>
                      <a href="blog-single.html">
                        Essential Security Tips to Protect Your Remote Workforce
                        and Data
                      </a>
                    </h2>
                  </div>
                  {/* <!-- Post Item Content End --> */}
                  {/* <!-- Post Item Readmore Button Start--> */}
                  <div class="post-item-btn">
                    <a href="blog-single.html" class="readmore-btn">
                      read more
                    </a>
                  </div>
                  {/* <!-- Post Item Readmore Button End--> */}
                </div>
                {/* <!-- Post Item Body End --> */}
              </div>
              {/* <!-- Post Item End --> */}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Blog;
