import React from "react";
import Header from "./components/Header.jsx";
import Hero from "./components/Header.jsx/Hero/index.jsx";
import Scrolling from "./components/Header.jsx/Scrolling/index.jsx";
import About from "./components/About/index.jsx";
// import $ from "jquery";
// import Service from "./index.jsx";
import Service from "../src/components/Service/index.jsx";
import ChooseUs from "./components/Choose-us/index.jsx";
import Work from "./components/Work/index.jsx";
import CaseStudy from "./components/CaseStudy/index.jsx";
import Intro from "./components/Intro/index.jsx";
import OurFeature from "./components/OurFeature/index.jsx";
import Pricing from "./components/Pricing/index.jsx";
import Faq from "./components/Faq/index.jsx";
import Testimonial from "./components/Testimonial/index.jsx";
import Blog from "./components/Blog/index.jsx";
import Footer from "./components/Footer/index.jsx";
const App = () => {
  return (
    <>
      <Header></Header>
      <Hero></Hero>
      <Scrolling></Scrolling>
      <About />
      <Service />
      <ChooseUs />
      <Work />
      <CaseStudy />
      <Intro />
      <OurFeature />
      <Pricing />
      <Faq />
      <Testimonial />
      <Blog />
      <Footer />
    </>
  );
};

export default App;
