import "./about.css";
import React from "react";
import { documentToReactComponents } from "@contentful/rich-text-react-renderer";
import { Container, Row, Col } from "react-bootstrap";
import ContactForm from "../Global/ContactForm";
import ReviewLogo from "../Global/ReviewLogo";
import "../Healthcare/healthcare.css";
function AboutPage({ about }) {
  return (
    <>
      {about?.items?.map((item, index) => {
        const rawUrl = item?.fields?.backgroundImage?.fields?.file?.url;
        const imageUrl =
          rawUrl && rawUrl.startsWith("//") ? `https:${rawUrl}` : rawUrl;
        return (
          <section
            key={item?.sys?.id || index}
            className="banner-section border about-banner"
            style={imageUrl ? { backgroundImage: `url(${imageUrl})` } : {}}
          >
            <Container>
              <Row className="align-items-center">
                <Col lg={7}>
                  <div className="main-title">
                    {item?.fields?.heading &&
                      documentToReactComponents(item.fields.heading)}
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
      })}
    </>
  );
}
export default AboutPage;
