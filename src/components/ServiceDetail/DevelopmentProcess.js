import "../Healthcare/healthcare.css";
import React from "react";
import { documentToReactComponents } from "@contentful/rich-text-react-renderer";
import { Container, Row, Col } from "react-bootstrap";
import ContactButton from "../Button/ContactButton";
function DevelopmentProcess({ heading, processStep }) {
  if (!heading && (!processStep || processStep.length === 0)) {
    return null;
  }
  return (
    <section className="section development-process-section">
      <Container>
        <Row className="align-items-start">
          {/* Left sticky content */}
          <Col lg={6} className="sticky-scroll mb-lg-0 mb-5">
            {heading && (
              <div className="main-title">
                {documentToReactComponents(heading)}
                <ContactButton className="mt-2" />
              </div>
            )}
          </Col>
          {/* Right simple listing */}
          <Col lg={6}>
            <div className="process-step simple-listing">
              {Array.isArray(processStep) &&
                processStep.map((card, index) => (
                  <div
                    key={card.sys?.id || index}
                    className="process-step-item mb-md-5 mb-4"
                  >
                    <span className="step-label">Step {index + 1}</span>
                    {card?.fields?.heading && (
                      <h3 className="mb-3">{card.fields.heading}</h3>
                    )}
                    {card?.fields?.description && (
                      <div className="mb-3">
                        {documentToReactComponents(card.fields.description)}
                      </div>
                    )}
                    {card?.fields?.image?.fields?.file?.url && (
                      <div className="step-img">
                        <img
                          className="radius"
                          src={`https:${card.fields.image.fields.file.url}`}
                          alt={
                            card?.fields?.image?.fields?.title || "Step image"
                          }
                        />
                      </div>
                    )}
                  </div>
                ))}
            </div>
          </Col>
        </Row>
      </Container>
    </section>
  );
}
export default DevelopmentProcess;
