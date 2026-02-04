import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import { documentToReactComponents } from "@contentful/rich-text-react-renderer";
import ContactButton from "../Button/ContactButton";

function Technology({ heading, images = [] }) {
  // Hide the section if both heading and images are empty or images is an empty array
  if (!heading && images.length === 0) {
    return null; // Hide the section if all values are empty
  }
  return (
    <section className="section technology-section bg-dark border">
      <Container>
        <Row>
          {heading && (
            <Col lg={6}>
              <div className="main-title">
                {documentToReactComponents(heading)}
                <ContactButton className="mt-4" />
              </div>
            </Col>
          )}
          {/* Images Section */}
          {images?.length > 0 && (
            <Col lg={6} className="mt-lg-0 mt-md-5 mt-4">
              <Row className="g-md-4 g-2">
                {images.map((card, index) =>
                  card?.fields?.file?.url ? (
                    <Col
                      xs={6}
                      key={card?.sys?.id || card?.fields?.title || index}
                    >
                      <div className="technology-logo bg-white rounded">
                        <img
                          src={`https:${card.fields.file.url}`}
                          alt={card.fields.title || "Technology Logo"}
                        />
                      </div>
                    </Col>
                  ) : null,
                )}
              </Row>
            </Col>
          )}
        </Row>
      </Container>
    </section>
  );
}
export default Technology;
