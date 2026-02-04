// "use client";

import React from "react";
import { Container, Accordion, Row, Col } from "react-bootstrap";
import { documentToReactComponents } from "@contentful/rich-text-react-renderer";
import ContactButton from "../Button/ContactButton";

function WhyPartner({
  heading,
  description,
  whyPartnerAccordion = [],
  image,
  bottomDescription,
}) {
  if (
    !heading &&
    !description &&
    !image &&
    !bottomDescription &&
    (!whyPartnerAccordion || whyPartnerAccordion.length === 0)
  ) {
    return null; // Hide the section if all values are empty
  }
  return (
    <section className="section IndustriesServe-section why-partner">
      <Container>
        {/* Title & Description */}
        <div className="main-title text-center mx-auto">
          {heading && (
            <h2
              className="mb-32"
              dangerouslySetInnerHTML={{ __html: heading }}
            />
          )}
          {description && (
            <div className="description">
              {documentToReactComponents(description)}
            </div>
          )}
        </div>

        <div className="industries-row">
          {/* Accordion */}
          {whyPartnerAccordion.length > 0 && (
            <div className="industries-accordion">
              <Accordion defaultActiveKey="0">
                {whyPartnerAccordion.map((card, index) => (
                  <Accordion.Item
                    eventKey={index.toString()}
                    key={card.sys?.id || `accordion-${index}`}
                  >
                    {card?.fields?.heading && (
                      <Accordion.Header as="div" className="h5">
                        <span className="accordion-number">
                          {index + 1 < 10 ? `0${index + 1}` : index + 1}
                        </span>
                        {card.fields.heading}
                      </Accordion.Header>
                    )}
                    <Accordion.Body>
                      {card?.fields?.description &&
                        documentToReactComponents(card.fields.description)}
                    </Accordion.Body>
                  </Accordion.Item>
                ))}
              </Accordion>
            </div>
          )}

          {/* Image */}
          {image?.fields?.file?.url && (
            <div className="industries-img">
              <img
                className="radius w-100 object-fit-cover"
                src={image.fields.file.url}
                alt="Industries"
              />
            </div>
          )}
        </div>
        {bottomDescription && (
          <Row className="align-items-center">
            <Col lg={8}>
              <div className="bottom-description">
                {documentToReactComponents(bottomDescription)}
              </div>
            </Col>

            <Col lg={4} className="text-lg-end mt-lg-0 mt-4">
              <ContactButton text="Get your free consultation now!" />
            </Col>
          </Row>
        )}
      </Container>
    </section>
  );
}

export default WhyPartner;
