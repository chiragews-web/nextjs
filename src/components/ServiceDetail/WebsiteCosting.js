import "./service.css";
import { documentToReactComponents } from "@contentful/rich-text-react-renderer";
import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import ContactButton from "../Button/ContactButton";
function WebsiteCosting({ heading, description, image, imageContent }) {
  // Check if all key values are empty or falsy
  if (!heading && !description && !image && !imageContent) {
    return null; // Hide the section if all values are empty
  }
  return (
    <section className="section websitecosting-section pt-0">
      <Container>
        <Col lg={5} className="main-title">
          <h2
            className="mb-lg-0 mb-4"
            dangerouslySetInnerHTML={{ __html: heading }}
          />
        </Col>
        <Row className="justify-content-end">
          <Col lg={6}>
            <div className="description">
              {documentToReactComponents(description)}
              {image?.fields?.file?.url && (
                <div
                  className="websitecosting-image p-4 rounded-4"
                  style={{
                    background: `url(${image.fields.file.url}) no-repeat center / cover`,
                  }}
                >
                  {imageContent && (
                    <p className="h4 text-white mb-0">{imageContent}</p>
                  )}
                  <div className="text-end">
                    <ContactButton />
                  </div>
                </div>
              )}
            </div>
          </Col>
        </Row>
      </Container>
    </section>
  );
}
export default WebsiteCosting;
