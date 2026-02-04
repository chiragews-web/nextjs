import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import { documentToReactComponents } from "@contentful/rich-text-react-renderer";
import ContactButton from "../Button/ContactButton";

function IntegrationWorkflows({ heading, description, comparison = [] }) {
  if (!heading && !description && (!comparison || comparison.length === 0)) {
    return null; // Hide the section if all values are empty
  }
  return (
    <section className="section comparison-section pb-0">
      <Container>
        {heading && (
          <div className="main-title mb-5">
            {documentToReactComponents(heading)}
          </div>
        )}

        {Array.isArray(comparison) && comparison.length > 0 && (
          <div className="comparison-block">
            {/* First comparison item */}

            {comparison.slice(0, 1).map((card, index) => {
              const rawUrl =
                card?.fields?.image?.fields?.file?.url ||
                card?.fields?.file?.url ||
                card?.fields?.logo?.fields?.file?.url ||
                card?.fields?.icon?.fields?.file?.url;

              const imageUrl =
                typeof rawUrl === "string"
                  ? rawUrl.startsWith("//")
                    ? `https:${rawUrl}`
                    : rawUrl
                  : null;

              return (
                <div
                  className="comparison-title comparison-item fs-16"
                  key={card?.sys?.id || index}
                >
                  {(imageUrl || card?.fields?.heading) && (
                    <div className="comparison-header text-center">
                      {imageUrl && (
                        <img
                          src={imageUrl}
                          alt={card?.fields?.heading || "Technology Logo"}
                        />
                      )}
                      {
                        <div className="h6 text-white mb-0">
                          {card.fields.heading}
                        </div>
                      }
                    </div>
                  )}

                  <div className="comparison-body">
                    {card?.fields?.description &&
                      documentToReactComponents(card.fields.description)}
                  </div>
                </div>
              );
            })}

            {/* Remaining comparison items */}
            <div className="comparison-content">
              {comparison.slice(1).map((card, index) => {
                const rawUrl =
                  card?.fields?.image?.fields?.file?.url ||
                  card?.fields?.file?.url ||
                  card?.fields?.logo?.fields?.file?.url ||
                  card?.fields?.icon?.fields?.file?.url;

                const imageUrl =
                  typeof rawUrl === "string"
                    ? rawUrl.startsWith("//")
                      ? `https:${rawUrl}`
                      : rawUrl
                    : null;

                return (
                  <div
                    className="comparison-item fs-16"
                    key={card?.sys?.id || index + 1}
                  >
                    {(imageUrl || card?.fields?.heading) && (
                      <div className="comparison-header text-center">
                        {imageUrl && (
                          <img
                            src={imageUrl}
                            alt={card?.fields?.heading || "Technology Logo"}
                          />
                        )}
                        {card?.fields?.heading && (
                          <div className="h6 text-white mb-0">
                            {card.fields.heading}
                          </div>
                        )}
                      </div>
                    )}

                    <div className="comparison-body">
                      {card?.fields?.description &&
                        documentToReactComponents(card.fields.description)}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
        {description && (
          <Row>
            {description && (
              <Col xxl={9} lg={8} className="comparison-description">
                <Row className="justify-content-between">
                  {documentToReactComponents(description)}
                </Row>
              </Col>
            )}
            <Col xxl={3} lg={4} className="text-lg-end mt-lg-0 mt-4">
              {ContactButton && (
                <ContactButton text="Book Your Free Consultation Session Now!" />
              )}
            </Col>
          </Row>
        )}
      </Container>
    </section>
  );
}

export default IntegrationWorkflows;
