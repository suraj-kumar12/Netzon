import React from "react";

const Header = () => {
  return (
    <>
      <header class="main-header">
        <div class="header-sticky">
          <nav class="navbar navbar-expand-lg">
            <div class="container-fluid">
              <a class="navbar-brand" href="index.html">
                <img src="/logo.svg" alt="Logo" />
              </a>

              <div class="collapse navbar-collapse main-menu">
                <div class="nav-menu-wrapper">
                  <ul class="navbar-nav mr-auto" id="menu">
                    <li class="nav-item submenu">
                      <a class="nav-link" href="index.html">
                        Home
                      </a>
                    </li>
                    <li class="nav-item">
                      <a class="nav-link" href="about.html">
                        About Us
                      </a>
                    </li>
                    <li class="nav-item">
                      <a class="nav-link" href="services.html">
                        Services
                      </a>
                    </li>
                    <li class="nav-item">
                      <a class="nav-link" href="blog.html">
                        Blog
                      </a>
                    </li>
                    <li class="nav-item">
                      <a class="nav-link" href="contact.html">
                        Contact Us
                      </a>
                    </li>
                  </ul>
                </div>
                <div class="header-btn">
                  <a class="btn-default" href="contact.html">
                    Contact Us
                  </a>
                </div>
              </div>

              <div class="navbar-toggle"></div>
            </div>
          </nav>
          <div class="responsive-menu"></div>
        </div>
      </header>
    </>
  );
};

export default Header;
