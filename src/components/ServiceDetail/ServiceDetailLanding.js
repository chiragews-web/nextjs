import "./service.css";
import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import { documentToReactComponents } from "@contentful/rich-text-react-renderer";
import ContactForm from "../Global/ContactForm";
import ReviewLogo from "../Global/ReviewLogo";
function ServiceDetailLanding({ heading, image }) {
  const renderHeading = () => {
    // If heading is plain text (string)
    if (typeof heading === "string") {
      return <h2>{heading}</h2>;
    }
    // If heading is rich text object
    if (heading?.nodeType) {
      return <div>{documentToReactComponents(heading)}</div>;
    }
    return null;
  };
  return (
    <section
      className="banner-section border servicedetail-banner"
      style={image ? { backgroundImage: `url(${image})` } : {}}
    >
      <Container>
        <Row className="align-items-center">
          <Col lg={7}>
            <div className="main-title text-white fs-16 pb-lg-0 pb-5">
              {renderHeading()}
              <ReviewLogo />
            </div>
          </Col>
          <Col lg={5} className="form-col">
            <ContactForm />
          </Col>
        </Row>
      </Container>
    </section>
  );
}
export default ServiceDetailLanding;
