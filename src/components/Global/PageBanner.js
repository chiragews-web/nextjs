import React from "react";
import { documentToReactComponents } from "@contentful/rich-text-react-renderer";
import { Container, Row, Col } from "react-bootstrap";
import ContactForm from "./ContactForm";
import ReviewLogo from "./ReviewLogo";

import "../RealEstate/real-estate.css"; // If needed, change this path

function PageBanner({ data }) {
  if (!data) return null;

  return (
    <section
      className="page-banner banner-section border"
      style={{
        backgroundImage: data?.backgroundImage
          ? `url(${data.backgroundImage})`
          : "none", // Make sure the image URL is properly passed
      }}
    >
      <Container>
        <Row className="align-items-center">
          <Col lg={7}>
            <div className="main-title">
              {data?.heading && <h1>{data.heading}</h1>}
              {data?.description && (
                <div className="description">
                  {documentToReactComponents(data.description)}
                </div>
              )}

              <ReviewLogo />
            </div>
          </Col>

          <Col lg={5} className="form-col mt-lg-0 mt-5">
            <ContactForm />
          </Col>
        </Row>
      </Container>
    </section>
  );
}

export default PageBanner;
