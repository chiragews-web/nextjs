import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import { documentToReactComponents } from "@contentful/rich-text-react-renderer";
import "./contact.css";
import Reviews from "../Global/Reviews";
import ContactInfo from "../Global/ContactInfo";
import ContactForm from "../Global/ContactForm";

function ContactLanding({ contact }) {
  return (
    <section className="banner-section border contact-banner">
      <Container>
        <Row>
          <Col lg={7}>
            {contact?.items?.map((item, index) => (
              <div className="main-title" key={index}>
                {item.fields.heading && (
                  <h1 className="text-white mb-lg-4 mb-3">
                    {item.fields.heading}
                  </h1>
                )}
                {typeof item?.fields?.form === "string" && (
                  <div
                    dangerouslySetInnerHTML={{ __html: item.fields.form }}
                  />
                )}

                {item.fields.description && (
                  <div className="text-white">
                    {documentToReactComponents(item?.fields?.description)}
                  </div>
                )}
              </div>
            ))}
            <div className="my-5 pb-2 ">
              <Reviews />
            </div>
            <div className="d-md-block d-none">
              <ContactInfo />
            </div>
          </Col>
          {contact?.items?.map((item, index) => (
            <Col lg={5} className="form-col mt-lg-0 mt-md-5" key={index}>
              <ContactForm />
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  );
}

export default ContactLanding;
