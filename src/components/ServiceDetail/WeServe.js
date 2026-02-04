import "./service.css";
import { documentToReactComponents } from "@contentful/rich-text-react-renderer";
import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import ContactButton from "../Button/ContactButton";
function WeServe({ heading, serveBlock = [] }) {
  if (!heading && !serveBlock.length) return null;
  const ServicesInfo = () => {
    if (!serveBlock.length) return null;
    return (
      <>
        {serveBlock.map((card, index) => (
          <Col xs={6} key={card.sys?.id || index}>
            <div className="serve-item">
              {card.fields.image?.fields?.file?.url && (
                <img
                  src={card.fields.image.fields.file.url}
                  alt={card.fields.heading || "Service image"}
                />
              )}
              {card.fields.heading && (
                <p className="h5">{card.fields.heading}</p>
              )}
            </div>
          </Col>
        ))}
      </>
    );
  };
  return (
    <section className="section WeServe-section">
      <Container>
        <div className="serve-flex">
          <Row className="align-items-center">
            <Col lg={6} className="mb-lg-0 mb-5">
              <div className="main-title text-center">
                {heading && documentToReactComponents(heading)}
                <ContactButton text="Custom Request?" />
              </div>
            </Col>
            {serveBlock.length > 0 && (
              <Col lg={6}>
                <Row className="serve gy-2 gx-md-3 gx-2">
                  <ServicesInfo />
                </Row>
              </Col>
            )}
          </Row>
        </div>
      </Container>
    </section>
  );
}
export default WeServe;
