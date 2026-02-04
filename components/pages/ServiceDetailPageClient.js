"use client";

import ServiceDetailLanding from "../../src/components/ServiceDetail/ServiceDetailLanding";
import ServiceInfo from "../../src/components/ServiceDetail/ServiceInfo";
import WebsiteCosting from "../../src/components/ServiceDetail/WebsiteCosting";
import Testimonials from "../../src/components/Home/Testimonials";
import Speed from "../../src/components/ServiceDetail/Speed";
import ServicesTab from "../../src/components/ServiceDetail/ServicesTab";
import WhyService from "../../src/components/ServiceDetail/WhyService";
import CaseStudies from "../../src/components/Global/CaseStudies";
import IndustriesServe from "../../src/components/ServiceDetail/IndustriesWeServe";
import ServiceFaq from "../../src/components/ServiceDetail/ServiceFaq";
import Worktogether from "../../src/components/Global/Worktogether";
import BookYourCall from "../../src/components/Global/BookYourCall";
import WhyPartner from "../../src/components/ServiceDetail/WhyPartner";
import IntegrationWorkflows from "../../src/components/ServiceDetail/IntegrationWorkflows";
import Technology from "../../src/components/ServiceDetail/Technology";
import Comparison from "../../src/components/ServiceDetail/Comparison";
import DevelopmentProcess from "../../src/components/ServiceDetail/DevelopmentProcess";
import WithUs from "../../src/components/ServiceDetail/WithUs";
import WeServe from "../../src/components/ServiceDetail/WeServe";

function ServiceDetailPageClient({
  serviceDetail,
  industriesServe,
  showTestimonials,
  showIndustriesServe,
}) {
  return (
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

      {showIndustriesServe && (
        <IndustriesServe data={industriesServe?.items || []} />
      )}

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
  );
}

export default ServiceDetailPageClient;
