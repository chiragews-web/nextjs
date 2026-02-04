// HomePage.js
import React, { useState, useEffect } from "react";
import useContentful from "../useContentful";
import { Helmet } from "react-helmet-async";
import Home from "../components/Home/Home";
import About from "../components/Home/About";
import Services from "../components/Home/Services";
import Step from "../components/Home/Step";
import Workflow from "../components/Home/Workflow";
import WeServe from "../components/Home/WeServe";
import Testimonials from "../components/Home/Testimonials";
import Portfolio from "../components/Home/Portfolio";
import Contact from "../components/Home/Contact";
import WorkTogetherSection from "../components/Global/Worktogether";
import BookYourCall from "../components/Global/BookYourCall";

function HomePage({ metaHome, descHome }) {
  const [home, setHome] = useState([]);

  const { getHome } = useContentful();

  useEffect(() => {
    let mounted = true;

    Promise.all([getHome()])
      .then(([homeRes]) => {
        if (!mounted) return;
        setHome(homeRes || []);
      })
      .catch((err) => {
        console.error("Error fetching home page data:", err);
        if (mounted) {
          setHome([]);
        }
      });

    return () => {
      mounted = false;
    };
  }, [getHome]);

  return (
    <>
      <Helmet bodyAttributes={{ class: "home" }}>
        <title>{metaHome}</title>
        <meta name="description" content={descHome} />

        {/* JSON-LD for Organization */}
        <script type="application/ld+json">
          {`
      {
        "@context": "https://schema.org",
        "@type": "Organization",
        "name": "Elite Web Solutions",
        "alternateName": "Elite Web Solutions",
        "url": "https://elitewebsolutions.co/",
        "logo": "https://elitewebsolutions.co/static/media/site-logo-light.713a498794fcbf11fb9e.png",
        "sameAs": [
          "https://www.facebook.com/elitewebsolutions1",
          "https://instagram.com/elitewebsolutions_?igshid=YmMyMTA2M2Y=",
          "https://www.linkedin.com/company/elite-websolutions/"
        ]
      }
    `}
        </script>

        {/* JSON-LD for WebSite */}
        <script type="application/ld+json">
          {`
      {
        "@context": "https://schema.org/",
        "@type": "WebSite",
        "name": "Elite Web Solutions",
        "url": "https://elitewebsolutions.co/",
        "potentialAction": {
          "@type": "SearchAction",
          "target": "https://elitewebsolutions.co/{search_term_string}",
          "query-input": "required name=search_term_string"
        }
      }
    `}
        </script>

        <script type="application/ld+json">
          {`
{
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "name": "Elite Web Solutions",
  "image": "https://elitewebsolutions.co/path-to-logo.png",
  "description": "Elite Web Solutions delivers custom web design, development, UI/UX and SEO services to help businesses grow online.",
  "url": "https://elitewebsolutions.co/",
  "telephone": "+919602503389",
  "email": "contact@elitewebsolutions.co",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "1111 Shivalik Shilp Iskcon Cross Road, Sarkhej - Gandhinagar Hwy",
    "addressLocality": "Ahmedabad, Gujarat",
    "postalCode": "380058",
    "addressCountry": "IN"
  },
  "areaServed": "Global",
  "priceRange": "$$$"
}
    `}
        </script>

        <script type="application/ld+json">
          {`
      
       {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": [
    {
      "@type": "ListItem",
      "position": 1,
      "name": "Home",
      "item": "https://elitewebsolutions.co/"
    }
  ]
}
    `}
        </script>
      </Helmet>

      <main className="site-main">
        <Home home={home} />
        <Services home={home} />
        <Testimonials />
        <About home={home} />

        <Step home={home} />
        <Workflow home={home} />
        <Portfolio home={home} />
        <WorkTogetherSection />

        {/* {workTogether && <Worktogether data={workTogether} />} */}
        <WeServe home={home} />

        <BookYourCall />
        <Contact home={home} />
      </main>
    </>
  );
}

export default HomePage;
