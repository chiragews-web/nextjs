"use client";
import { documentToReactComponents } from "@contentful/rich-text-react-renderer";
import "./service.css";
import React, { useState } from "react";
import { Container, Accordion, Row, Col } from "react-bootstrap";
import ContactButton from "../Button/ContactButton";
function ServiceFaq({ heading, faq = [] }) {
  const handleMobileScrollToHeader = (e) => {
    if (typeof window === "undefined") return;
    if (window.innerWidth > 767) return;
    const target = e.currentTarget;
    setTimeout(() => {
      const yOffset = -70;
      const y =
        target.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: "smooth" });
    }, 250);
  };
  const ServiceFaqContent = () => {
    const [activeKey, setActiveKey] = useState("0"); // Set the default active item in left block
    if (!faq.length) return null;
    const count = faq.length;
    const half = Math.ceil(count / 2);
    const left = faq.slice(0, half);
    const right = faq.slice(half);
    const handleHeaderClick = (globalIndex, columnIndex) => {
      setActiveKey(globalIndex.toString()); // Keep track of the active key for left block
      // Optional: handle different behaviors for the right block if needed
    };
    const renderCards = (cards, offset = 0, column = "left") => {
      const localActiveKey =
        activeKey !== null &&
        activeKey >= offset &&
        activeKey < offset + cards.length
          ? activeKey
          : null;
      return (
        <Accordion activeKey={localActiveKey} className="industries-accordion">
          {cards.map((card, idx) => {
            const globalIndex = offset + idx;
            return (
              <div
                className="industries-cell"
                key={card.sys?.id || globalIndex}
              >
                <Accordion.Item eventKey={globalIndex.toString()}>
                  <Accordion.Header
                    as="div"
                    onClick={(e) => {
                      handleMobileScrollToHeader(e);
                      handleHeaderClick(globalIndex, column);
                    }}
                  >
                    {card?.fields?.heading}
                  </Accordion.Header>
                  <Accordion.Body>
                    {card?.fields?.description &&
                      documentToReactComponents(card.fields.description)}
                  </Accordion.Body>
                </Accordion.Item>
              </div>
            );
          })}
        </Accordion>
      );
    };
    return (
      <Row className="industries-columns">
        <Col lg={6}>{renderCards(left, 0, "left")}</Col>
        <Col lg={6}>{renderCards(right, half, "right")}</Col>
      </Row>
    );
  };
  return (
    <section className="section ServiceFaq-section border">
      <Container>
        <div className="main-title">
          <div>{heading && documentToReactComponents(heading)}</div>
          <ContactButton />
        </div>
        <ServiceFaqContent />
      </Container>
    </section>
  );
}
export default ServiceFaq;
