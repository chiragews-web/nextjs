import React from "react";
import { Container, Accordion } from "react-bootstrap";
import { documentToReactComponents } from "@contentful/rich-text-react-renderer";
import ContactButton from "../Button/ContactButton";

function IntegrationWorkflows({ heading, whyPartnerAccordion = [], image }) {
  if (
    !heading &&
    !image &&
    (!whyPartnerAccordion || whyPartnerAccordion.length === 0)
  ) {
    return null;
  }

  const handleMobileScrollToHeader = (e) => {
    // ✅ only mobile devices (<= 767px)
    if (typeof window === "undefined") return;
    if (window.innerWidth > 767) return;

    const target = e.currentTarget;

    // wait for accordion expand animation, then scroll
    setTimeout(() => {
      const yOffset = -70; // adjust to your sticky header height
      const y =
        target.getBoundingClientRect().top + window.pageYOffset + yOffset;

      window.scrollTo({ top: y, behavior: "smooth" });
    }, 250);
  };

  return (
    <section className="section integrations-section">
      <Container>
        <div className="integrations-flex">
          {image?.fields?.file?.url && (
            <div className="integrations-img">
              <img
                className="radius w-100 object-fit-cover"
                src={image.fields.file.url}
                alt="Industries"
              />
            </div>
          )}

          <div className="integrations-content">
            <div className="main-title mt-xxl-5 mt-4">
              {documentToReactComponents(heading)}
              {whyPartnerAccordion.length > 0 && (
                <div className="integrations-accordion">
                  <Accordion defaultActiveKey="0">
                    {whyPartnerAccordion.map((card, index) => (
                      <Accordion.Item
                        eventKey={index.toString()}
                        key={card.sys?.id || `accordion-${index}`}
                      >
                        {card?.fields?.heading && (
                          <Accordion.Header
                            as="h5"
                            onClick={handleMobileScrollToHeader}
                          >
                            {card.fields.heading}
                          </Accordion.Header>
                        )}

                        <Accordion.Body className="fs-16 p-0">
                          {card?.fields?.description &&
                            documentToReactComponents(card.fields.description)}
                        </Accordion.Body>
                      </Accordion.Item>
                    ))}
                  </Accordion>
                </div>
              )}
            </div>

            <div className="industries-row">
              <ContactButton className="mt-4" />
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

export default IntegrationWorkflows;
