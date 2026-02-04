import React, { useEffect, useState } from "react";
import { Helmet } from "react-helmet-async";
import useContentful from "../useContentful";

import PageBanner from "../components/Global/PageBanner";
import Problems from "../components/Global/Problems";
import Services from "../components/Global/Services";
import Testimonials from "../components/Home/Testimonials";
import KeyFeatures from "../components/RealEstate/KeyFeatures";
import CaseStudies from "../components/Global/CaseStudies";
import IndustriesWeServe from "../components/Global/IndustriesWeServe";
import WhyChoose from "../components/Global/WhyChooseWordpress";
import WeServe from "../components/Global/WeServe";
import DevelopmentProcess from "../components/Global/DevelopmentProcess";
import Faq from "../components/Global/Faq";
import Worktogether from "../components/Global/Worktogether";
import BookYourCall from "../components/Global/BookYourCall";

function RealEstate({ metaRealEstate, descRealEstate }) {
  const [RealEstate, setRealEstate] = useState([]); // State to hold RealEstate data
  const { getRealEstate, getTestimonials, getWhyChoose } = useContentful(); // Fetch data from Contentful
  const [bannerData, setBannerData] = useState(null);
  const [problemsData, setProblemsData] = useState({ items: [] });
  const [servicesData, setServicesData] = useState({ items: [] });
  const [industriesData, setIndustriesData] = useState({
    items: [],
  });
  const [WeServeData, setWeServeData] = useState({ items: [] });
  const [DevelopmentProcessData, setDevelopmentProcess] = useState({
    items: [],
  });
  const [FaqData, setFaq] = useState({ items: [] });

  const [testimonialsData, setTestimonialsData] = useState([]);
  const [whyChooseWordpress, setWhyChooseWordpress] = useState([]);

  useEffect(() => {
    // Fetch RealEstate Data
    getRealEstate().then((entry) => {
      if (entry?.items?.length) {
        const fields = entry.items[0].fields;

        // Set RealEstate Data
        setRealEstate(entry);

        // Set Banner Data
        setBannerData({
          heading: fields.heading,
          description: fields.description,
          backgroundImage: fields.backgroundImage?.fields?.file?.url
            ? `https:${fields.backgroundImage.fields.file.url}`
            : null,
        });

        // Set Problems Data
        setProblemsData({
          items: [
            {
              fields: {
                problemsHeading: fields.problemsHeading,
                problemsDescription: fields.problemsDescriptions,
                problemsBlock: fields.problemsBlock,
                link: fields.link,
                linkText: fields.linkText,
              },
            },
          ],
        });

        // Set Services Data
        setServicesData({
          items: [
            {
              fields: {
                services: fields.services,
                servicesHeading: fields.servicesHeading,
                servicesBlock: fields.servicesBlock,
              },
            },
          ],
        });

        setIndustriesData({
          items: [
            {
              fields: {
                heading: fields.integrationHeading,
                description: fields.integrationDescription,
                accordion: fields.integrationAccordion,
                image: fields.integrationImage,
              },
            },
          ],
        });

        // After setServicesData
        setWeServeData({
          items: [
            {
              fields: {
                heading: fields.weServeHeading,
                description: fields.weServeDescription,
                image: fields.weServeImage,
              },
            },
          ],
        });

        setDevelopmentProcess({
          items: [
            {
              fields: {
                heading: fields.developmentProcessHeading,
                maindescription: fields.developmentProcessDescription,
                step: fields.developmentProcessStep,
              },
            },
          ],
        });

        setFaq({
          items: [
            {
              fields: {
                heading: fields.faqHeading,
                faq: fields.faq,
              },
            },
          ],
        });
      }
    });

    // Fetch Testimonials Data
    getTestimonials().then((entries) => {
      setTestimonialsData(entries?.items || []);
    });
  }, [getRealEstate, getTestimonials]);

  // ✅ Fetch WhyChoose data
  useEffect(() => {
    getWhyChoose().then((entries) => {
      setWhyChooseWordpress(entries?.items || []);
    });
  }, [getWhyChoose]);

  return (
    <>
      <Helmet bodyAttributes={{ class: "real-estate-page light-header" }}>
        <title>{metaRealEstate}</title>
        <meta name="description" content={descRealEstate} />
      </Helmet>

      <main className="site-main">
        {/* Render the PageBanner with bannerData */}
        {bannerData && <PageBanner data={bannerData} />}

        {/* Render Problems, Services, and Testimonials */}
        <Problems data={problemsData} />
        <Services data={servicesData} />

        {/* Render Testimonials with the fetched testimonialsData */}
        <Testimonials data={testimonialsData} />

        {/* Render Key Features with the fetched RealEstate data */}
        <KeyFeatures data={RealEstate} />
        <CaseStudies />
        <IndustriesWeServe data={industriesData} />
        <WhyChoose data={whyChooseWordpress} />
        <WeServe data={WeServeData} />
        <DevelopmentProcess data={DevelopmentProcessData} />
        <Faq data={FaqData} />
        <Worktogether />
        <BookYourCall />
      </main>
    </>
  );
}

export default RealEstate;
