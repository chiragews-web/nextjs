// ServiceDetailPage.js
import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import useContentful from "../useContentful";
import { Helmet } from "react-helmet-async";
import "../components/Healthcare/healthcare.css";

// Components
import ServiceDetailLanding from "../components/ServiceDetail/ServiceDetailLanding";
import ServiceInfo from "../components/ServiceDetail/ServiceInfo";
import WebsiteCosting from "../components/ServiceDetail/WebsiteCosting";
import Testimonials from "../components/Home/Testimonials";
import Speed from "../components/ServiceDetail/Speed";
import ServicesTab from "../components/ServiceDetail/ServicesTab";
import WhyService from "../components/ServiceDetail/WhyService";
import CaseStudies from "../components/Global/CaseStudies";
import IndustriesServe from "../components/ServiceDetail/IndustriesWeServe";
import ServiceFaq from "../components/ServiceDetail/ServiceFaq";
import Worktogether from "../components/Global/Worktogether";
import BookYourCall from "../components/Global/BookYourCall";
import WhyPartner from "../components/ServiceDetail/WhyPartner";
import IntegrationWorkflows from "../components/ServiceDetail/IntegrationWorkflows";
import Technology from "../components/ServiceDetail/Technology";
import Comparison from "../components/ServiceDetail/Comparison";
import DevelopmentProcess from "../components/ServiceDetail/DevelopmentProcess";
import WithUs from "../components/ServiceDetail/WithUs";
import WeServe from "../components/ServiceDetail/WeServe";
import NotFound from "./NotFound";

/**
 * ✅ Allow only real service URLs
 */
const ALLOWED_SERVICE_SLUGS = [
  "wordpress-development-company",
  "ui-ux-design-services",
  "webflow-development-services",
  "shopify-development-services",
  "react-native-development-services",
  "react-js-development-services",
  "woocommerce-development-services",
  "wix-development-services",
  "lms-development-company",
  "node-js-development-services",
  "angular-js-development-company",
];

function ServiceDetailPage() {
  const { slug } = useParams();
  // const navigate = useNavigate();
  const { getServiceDetail, getIndustriesServe } = useContentful();

  const [serviceDetail, setServiceDetail] = useState(null);
  const [industriesServe, setIndustriesServe] = useState([]);
  const [showTestimonials, setShowTestimonials] = useState(false);
  const [showIndustriesServe, setShowIndustriesServe] = useState(false);
  const [hasError, setHasError] = useState(false);

  /**
   * ✅ Fetch service detail (FAIL-SAFE)
   */
  useEffect(() => {
    if (!ALLOWED_SERVICE_SLUGS.includes(slug)) {
      setHasError(true);
      return;
    }

    const fetchService = async () => {
      try {
        const items = await getServiceDetail(slug);

        if (!items || items.length === 0) {
          setHasError(true);
          return;
        }

        const data = items[0];
        setServiceDetail(data);

        const show = Boolean(data?.fields?.displayTestimonials);
        setShowTestimonials(show);
        setShowIndustriesServe(show);
      } catch (error) {
        console.error("Service fetch failed:", error);
        setHasError(true); // 🔥 NEVER crash → prevents 5xx
      }
    };

    fetchService();
  }, [slug, getServiceDetail]);

  /**
   * Fetch industries (safe)
   */
  useEffect(() => {
    getIndustriesServe()
      .then((entries) => {
        setIndustriesServe(entries?.items || []);
      })
      .catch(() => {
        // silently fail – not critical for indexing
        setIndustriesServe([]);
      });
  }, [getIndustriesServe]);

  // ❌ Never return empty page to Google
  if (hasError) return <NotFound />;
  if (!serviceDetail) return <div style={{ minHeight: "60vh" }} />;

  const { metaTitle, metaDescription, breadcrumb_schema } =
    serviceDetail.fields;

  const canonicalUrl = `https://elitewebsolutions.co/${serviceDetail.fields.slug}/`;

  return (
    <>
      <Helmet
        bodyAttributes={{
          class: `service-detail ${serviceDetail.fields.slug}`,
        }}
      >
        <title>{metaTitle}</title>
        <meta name="description" content={metaDescription} />

        {/* ✅ SINGLE canonical (live domain only) */}
        <link rel="canonical" href={canonicalUrl} />

        {breadcrumb_schema && (
          <script type="application/ld+json">
            {JSON.stringify(breadcrumb_schema)}
          </script>
        )}
      </Helmet>

      <main className="site-main">
        <ServiceDetailLanding
          heading={serviceDetail.fields.heading}
          image={
            serviceDetail.fields.image?.fields?.file?.url
              ? `https:${serviceDetail.fields.image.fields.file.url}`
              : null
          }
          slug={serviceDetail.fields.slug}
          reviewLogo={serviceDetail.fields.reviewLogo}
        />

        <ServiceInfo
          heading={serviceDetail.fields.secondSectionHeading}
          description={serviceDetail.fields.secondSectionDescription}
          servicesInfo={serviceDetail.fields.servicesInfo}
          techPartnerBlock={serviceDetail.fields.techPartnerBlock}
        />

        <Speed
          heading={serviceDetail.fields.speedHeadin}
          sliderBlock={serviceDetail.fields.sliderBlock}
          description={serviceDetail.fields.speedDescription}
          speedList={serviceDetail.fields.speedList}
        />

        <WebsiteCosting
          heading={serviceDetail.fields.websiteCostingHeading}
          description={serviceDetail.fields.websiteCostingDescription}
          image={serviceDetail.fields.websiteCostingImage}
          imageContent={serviceDetail.fields.websiteCostingImageContent}
        />

        <ServicesTab
          title={serviceDetail.fields.services}
          heading={serviceDetail.fields.servicesHeading}
          description={serviceDetail.fields.servicesDescription}
          servicesBlock={serviceDetail.fields.servicesBlock}
        />

        <WithUs
          heading={serviceDetail.fields.withUsContent}
          servicesInfo={serviceDetail.fields.withUsListing}
        />

        <WhyService
          heading={serviceDetail.fields.detailsHeading}
          description={serviceDetail.fields.detailsDescription}
          servicesBlock={serviceDetail.fields.whyServicesTabbing}
        />

        <WhyPartner
          heading={serviceDetail.fields.whyPartnerHeading}
          description={serviceDetail.fields.whyPartnerDescription}
          whyPartnerAccordion={serviceDetail.fields.whyPartnerAccordion}
          image={serviceDetail.fields.whyPartnerImage}
          bottomDescription={serviceDetail.fields.whyPartnerBottomDescription}
        />

        {showTestimonials && <Testimonials />}

        <Comparison
          heading={serviceDetail.fields.comparisonHeading}
          description={serviceDetail.fields.comparisonDescription}
          comparison={serviceDetail.fields.comparisonItem}
        />

        <IntegrationWorkflows
          heading={serviceDetail.fields.integrationsWorkflows}
          whyPartnerAccordion={
            serviceDetail.fields.integrationsWorkflowsAccordion
          }
          image={serviceDetail.fields.integrationsWorkflowsImage}
        />

        <Technology
          heading={serviceDetail.fields.technologyExpertise}
          images={serviceDetail.fields.technologyImage}
        />

        {showIndustriesServe && <IndustriesServe data={industriesServe} />}

        <CaseStudies />

        <DevelopmentProcess
          heading={serviceDetail.fields.developmentProcess}
          processStep={serviceDetail.fields.processStep}
        />

        <ServiceFaq
          heading={serviceDetail.fields.faqHeading}
          faq={serviceDetail.fields.faq}
        />

        <Worktogether />
        <WeServe
          heading={serviceDetail.fields.industriesWeServeHeading}
          serveBlock={serviceDetail.fields.serveBlock}
        />
        <BookYourCall />
      </main>
    </>
  );
}

export default ServiceDetailPage;
