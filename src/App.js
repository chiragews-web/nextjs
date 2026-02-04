import React, { useCallback, useEffect, useState } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import Footer from "./components/Footer/Footer";
import Header from "./components/Header/Header";
import AboutPage from "./page/AboutPage";
import ContactPage from "./page/ContactPage";
// import HealthcarePage from "./page/HealthcarePage";
import HomePage from "./page/HomePage";
import ServiceDetailPage from "./page/ServiceDetailPage";
import { ToastContainer } from "react-toastify";
import PortfolioPage from "./page/PortfolioPage";
// import RealEstatePage from "./page/RealEstatePage";
import ThankyouPage from "./page/ThankyouPage";
import NotFound from "./page/NotFound";
// import BlogPage from "./page/BlogPage";
// import BlogDetail from "./page/BlogDetail";

// import PasswordProtect from "./PasswordProtect";
function App() {
  const location = useLocation(); // Hook to get the current location/pathname

  // Update the canonical URL dynamically
  useEffect(() => {
    const canonicalLink = document.querySelector('link[rel="canonical"]');
    if (canonicalLink) {
      const currentUrl = window.location.origin + location.pathname;
      canonicalLink.href = currentUrl; // Set the canonical link to the current URL
    }
  }, [location]); // This effect will run whenever the location (URL) changes

  // Home Page
  const metaHome = "Custom Web and Mobile App Development Company";
  const metaHomeDesc =
    "As the best web design and development company, our expertise spans across web design, website development, app development, LMS development, ecommerce solutions.";

  // About Page
  const metaAbout = "About | Elite";
  const metaAboutDesc =
    "Drive Business Success with Cutting-Edge Web Development Expertise - Creating Engaging Online Experiences for Businesses.";

  // Contact Page
  const metaContact = "Request a Free Quote for your Project Today!";
  const metaContactDesc =
    "Looking for top-notch web design and development service providers? Our skilled team creates converting, and responsive websites. Choose our web design and app development services for exceptional results!";

  // Healthcare Page
  // const metaHealthcare = "Healthcare | Elite";
  // const descHealthcare = "Discover Elite Web Solutions healthcare services.";

  // Real Estate Page
  // const metaRealEstate = "Real Estate | Elite";
  // const descRealEstate = "Discover Elite Web Solutions Real Estate.";

  // Blog Page
  // const metaBlogs = "Our Blog";
  // const descBlogs = "Read our latest insights";

  // Portfolio Page
  const metaPortfolio = "Portfolio | Elite";
  const descPortfolio = "Our portfolio projects";

  // Thank You Page
  const metaThankyou = "Thank You | Elite";
  const descThankyou = "Thank You";

  // 404 Page
  const metaNotFound = "404 | Elite";

  const [toggle, setToggle] = useState(false);
  const location1 = useLocation();

  const handleClick = useCallback(
    (state = "") => {
      if (state === "refresh") {
        setToggle(false);
      } else {
        setToggle(!toggle);
      }
    },
    [toggle],
  );

  // scroll to top when pathname changes
  const ScrollTop = () => {
    const location = useLocation();
    useEffect(() => {
      window.scrollTo({ top: 0, left: 0 });
    }, [location.pathname]);
    return null;
  };

  // ✅ scroll to hash element when hash changes, with header offset
  const ScrollToHash = () => {
    const { hash } = useLocation();

    useEffect(() => {
      if (!hash) return;

      const id = hash.replace("#", "");

      // wait for DOM to finish rendering
      setTimeout(() => {
        const el = document.getElementById(id);
        if (!el) return;

        const header = document.querySelector(".site-header");
        const offset = header ? header.offsetHeight : 0;
        const y = el.getBoundingClientRect().top + window.pageYOffset - offset;

        window.scrollTo({ top: y, behavior: "smooth" });
      }, 100); // 👈 100ms delay is usually enough
    }, [hash]);

    return null;
  };

  useEffect(() => {
    handleClick("refresh");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [location1.pathname]);

  return (
    <>
      <ScrollTop />
      <ScrollToHash />
      <Header toggle={toggle} handleClick={() => handleClick()} />

      <Routes>
        <Route
          path="/"
          element={<HomePage metaHome={metaHome} descHome={metaHomeDesc} />}
        />
        <Route
          path="/about-us/"
          element={
            <AboutPage metaAbout={metaAbout} descaBOUT={metaAboutDesc} />
          }
        />
        <Route
          path="/contact/"
          element={
            <ContactPage
              metaContact={metaContact}
              descContact={metaContactDesc}
            />
          }
        />
        {/*
<Route
  path="/healthcare/"
  element={
    <HealthcarePage
      metaHealthcare={metaHealthcare}
      descHealthcare={descHealthcare}
    />
  }
/>
*/}

        <Route
          path="/portfolio/"
          element={
            <PortfolioPage
              metaPortfolio={metaPortfolio}
              descPortfolio={descPortfolio}
            />
          }
        />
        {/*
        <Route
          path="/real-estate/"
          element={
            <RealEstatePage
              metaRealEstate={metaRealEstate}
              descRealEstate={descRealEstate}
            />
          }
        />
*/}
        <Route
          path="/thank-you/"
          element={
            <ThankyouPage
              metaThankyou={metaThankyou}
              descThankyou={descThankyou}
            />
          }
        />

        {/* Match service detail by slug - keep after specific routes */}
        {/* <Route
          path="/:slug"
          element={<ServiceDetailPage metaService={metaService} />}
        /> */}
        <Route path="/:slug" element={<ServiceDetailPage />} />

        {/*
        <Route
          path="/blog"
          element={<BlogPage metaBlogs={metaBlogs} descBlogs={descBlogs} />}
        />
        <Route path="/blog/:slug" element={<BlogDetail />} />
*/}
        {/* Catch-all 404 route should be the last route */}
        <Route path="*" element={<NotFound metaNotFound={metaNotFound} />} />
      </Routes>

      <ToastContainer />

      <Footer />
    </>
  );
}

export default App;
