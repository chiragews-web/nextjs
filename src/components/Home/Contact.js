import React from "react";
import { documentToReactComponents } from "@contentful/rich-text-react-renderer";
import { Container, Row, Col } from "react-bootstrap";
import ContactInfo from "../Global/ContactInfo";
import EwsContactForm from "../Global/Form";
function contact({ home }) {
  return (
    <section className="section contact-section">
      <Container fluid="lg">
        <Row className="flex-lg-row">
          <Col lg={6} className="contact-left">
            {home?.items?.length > 0 && (
              <div
                key={home.items[0].sys?.id || 0}
                className="main-title mb-32"
              >
                {/* Render contact heading if available */}
                {home.items[0].fields.contactHeading && (
                  <h2 className="h1 mb-lg-4 mb-2">
                    {home.items[0].fields.contactHeading}
                  </h2>
                )}
                {/* Render the description if available */}
                <div className="des">
                  {documentToReactComponents(
                    home.items[0]?.fields?.contactDescription,
                  )}
                </div>
              </div>
            )}
            <div className="d-lg-block d-none">
              <ContactInfo />
            </div>
          </Col>
          <Col lg={6}>
            <div className="contact-bottom">
              <div className="contact-form">
                <EwsContactForm />
              </div>
              <div className="d-lg-none d-block pt-4">
                <ContactInfo />
              </div>
            </div>
          </Col>
        </Row>
      </Container>
    </section>
  );
}
export default contact;
