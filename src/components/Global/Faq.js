import React from "react";
import { documentToReactComponents } from "@contentful/rich-text-react-renderer";
import { Container, Row, Col, Accordion } from "react-bootstrap";
import ContactButton from "../Button/ContactButton";

function Faq({ data }) {
  if (!data?.items?.length) return null;

  return (
    <section className="section faq-section border mb-md-5 mb-4">
      {data.items.map((item, index) => {
        const fields = item.fields || {};

        return (
          <Container key={item.sys?.id || `faq-${index}`}>
            <Row className="mb-5">
              <Col md={6} className="mb-md-0 mb-4">
                <div className="main-title">
                  {fields.heading && (
                    <h2
                      className="mb-0"
                      dangerouslySetInnerHTML={{ __html: fields.heading }}
                    />
                  )}
                </div>
              </Col>

              <Col md={6}>
                <div className="button-block text-md-end">
                  <ContactButton />
                </div>
              </Col>
            </Row>

            {fields.faq?.length > 0 && (
              <Accordion defaultActiveKey="0" className="faq-accordion">
                {fields.faq.map((card, idx) => (
                  <Accordion.Item
                    eventKey={idx.toString()}
                    key={card.sys?.id || `faq-item-${idx}`}
                  >
                    {card?.fields?.heading && (
                      <Accordion.Header as="div">
                        {card.fields.heading}
                      </Accordion.Header>
                    )}
                    <Accordion.Body>
                      {card?.fields?.description &&
                        documentToReactComponents(card.fields.description)}
                    </Accordion.Body>
                  </Accordion.Item>
                ))}
              </Accordion>
            )}
          </Container>
        );
      })}
    </section>
  );
}

export default Faq;
