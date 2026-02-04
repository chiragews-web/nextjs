import "./healthcare.css";
import React from "react";
import { documentToReactComponents } from "@contentful/rich-text-react-renderer";
import { Container, Row, Col } from "react-bootstrap";
import ContactForm from "../Global/ContactForm";
import ReviewLogo from "../Global/ReviewLogo";
function HealthcareLanding({ healthcare }) {
  return (
    <section className="banner-section healthcare-banner border">
      <Container>
        <Row className="align-items-center">
          {healthcare?.items?.map((item, index) => (
            <Col lg={7} key={item.sys.id || index}>
              <div className="main-title">
                {item.fields.heading && <h1>{item.fields.heading}</h1>}
                {item.fields.description && (
                  <div className="description">
                    {documentToReactComponents(item.fields.description)}
                  </div>
                )}
                <ReviewLogo />
              </div>
            </Col>
          ))}
          <Col lg={5} className="form-col mt-lg-0 mt-5">
            <ContactForm />
          </Col>
        </Row>
      </Container>
    </section>
  );
}
export default HealthcareLanding;
