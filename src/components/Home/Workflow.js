"use client";
import React, { useState } from "react";
import { documentToReactComponents } from "@contentful/rich-text-react-renderer";
import { Container, Row, Col } from "react-bootstrap";
function Workflow({ home }) {
  const [activeId, setActiveId] = useState(null);
  const getStepCards = (item) => {
    return item?.fields?.workInfo?.map((card, index) => {
      const isActive =
        activeId === null
          ? index === 0 // first block active by default
          : activeId === card.sys.id;
      return (
        <Col lg={4} md={6} key={card.sys.id}>
          <div className={`workflow-block h-100 ${isActive ? "active" : ""}`}>
            <div>
              {card?.fields?.heading && (
                <h3
                  className="h5 mb-xxl-4 mb-3"
                  onClick={() => setActiveId(card.sys.id)}
                >
                  {card?.fields?.heading}
                </h3>
              )}
              {card?.fields?.description && (
                <div className="workflow-description">
                  {documentToReactComponents(card?.fields?.description)}
                </div>
              )}
            </div>
            {item?.fields?.scheduleButton &&
              item?.fields?.scheduleButtonLink && (
                <a
                  className="button opacity-0"
                  href={item.fields.scheduleButtonLink}
                >
                  {item.fields.scheduleButton}
                </a>
              )}
          </div>
        </Col>
      );
    });
  };
  return (
    <section className="section workflow-section border">
      {home?.items?.map((item, index) => (
        <Container fluid="lg" key={index}>
          <div className="main-title mb-32">
            {item?.fields?.workWithHeading && (
              <h2 className="h1 text-white mb-0">
                {item.fields.workWithHeading}
              </h2>
            )}
            {item?.fields?.workWithDescription && (
              <p>{item.fields.workWithDescription}</p>
            )}
          </div>
          <Row className="workflow-flex g-2">{getStepCards(item)}</Row>
        </Container>
      ))}
    </section>
  );
}
export default Workflow;
