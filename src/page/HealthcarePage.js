import React, { useEffect, useState } from "react";
import { Helmet } from "react-helmet-async";
import useContentful from "../useContentful";

import PageBanner from "../components/Global/PageBanner";
import Problems from "../components/Global/Problems";
import Solution from "../components/Healthcare/Solution";
import Testimonials from "../components/Home/Testimonials";
import Additional from "../components/Healthcare/Additional";
import CaseStudies from "../components/Global/CaseStudies";
import WhyChoose from "../components/Global/WhyChooseWordpress";
import WeServe from "../components/Healthcare/WeServe";
import DevelopmentProcess from "../components/Global/DevelopmentProcess";
import Worktogether from "../components/Global/Worktogether";
import BookYourCall from "../components/Global/BookYourCall";
import Faq from "../components/Global/Faq";

function HealthcarePage({ metaHealthcare, descHealthcare }) {
  const [healthcare, setHealthcare] = useState({ items: [] });
  const [pageData, setPageData] = useState(null);

  const [testimonials, setTestimonials] = useState([]);
  const [whyChoose, setWhyChoose] = useState([]);
  const [FaqData, setFaq] = useState({ items: [] });

  const [developmentProcessData, setDevelopmentProcessData] = useState({
    items: [],
  }); // ✅ new state

  const { getHealthcare, getTestimonials, getWhyChoose } = useContentful();

  useEffect(() => {
    let mounted = true;

    getHealthcare()
      .then((hc) => {
        if (!mounted) return;
        setHealthcare(hc || { items: [] });

        if (hc?.items?.length > 0) {
          const fields = hc.items[0].fields;

          // Page Banner
          setPageData({
            heading: fields.heading,
            description: fields.description,
            backgroundImage: fields.bannerImage?.fields?.file?.url
              ? `https:${fields.bannerImage.fields.file.url}`
              : null,
          });

          // Development Process
          setDevelopmentProcessData({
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

          // FAQ Section
          setFaq({
            items: [
              {
                fields: {
                  heading: fields.faqHeading,
                  faq: fields.faq, // array of FAQ items from Contentful
                },
              },
            ],
          });
        }
      })
      .catch((err) => console.error("Error fetching healthcare:", err));

    // Fetch other data
    getTestimonials().then((t) => mounted && setTestimonials(t?.items ?? []));
    getWhyChoose().then((wc) => mounted && setWhyChoose(wc?.items ?? []));

    return () => {
      mounted = false;
    };
  }, [getHealthcare, getTestimonials, getWhyChoose]);

  const problemsData = healthcare?.items?.map((item) => ({
    fields: {
      problemsHeading: item.fields?.problemsHeading,
      problemsDescription: item.fields?.problemsDescriptions,
      problemsBlock: item.fields?.problemsBlock,
      link: item.fields?.link,
      linkText: item.fields?.linkText,
    },
  }));

  return (
    <>
      <Helmet bodyAttributes={{ class: "page-healthcare light-header" }}>
        <title>{metaHealthcare}</title>
        <meta name="description" content={descHealthcare} />
      </Helmet>

      <main className="site-main">
        {pageData && (
          <PageBanner
            data={{
              heading: pageData.heading,
              description: pageData.description,
              backgroundImage: pageData.backgroundImage,
            }}
          />
        )}

        {problemsData && <Problems data={{ items: problemsData }} />}
        <Solution healthcare={healthcare} />
        <Testimonials data={testimonials} />
        <Additional healthcare={healthcare} />
        <CaseStudies />
        <WhyChoose data={whyChoose} />
        <WeServe healthcare={healthcare} />
        {/* ✅ Render DevelopmentProcess with prepared data */}
        <DevelopmentProcess data={developmentProcessData} />

        <Faq data={FaqData} />
        <Worktogether />
        <BookYourCall />
      </main>
    </>
  );
}

export default HealthcarePage;
