"use client";
import React, { useMemo } from "react";
import { documentToReactComponents } from "@contentful/rich-text-react-renderer";
import { Container, Row, Col } from "react-bootstrap";
import ContactButton from "../Button/ContactButton";
function WeServe({ home }) {
  // collect all cards once
  const cards = useMemo(() => {
    if (!home?.items) return [];
    return home.items.flatMap((item, itemIdx) =>
      (item?.fields?.serveBlock || []).map((card, cardIdx) => ({
        key: `${itemIdx}-${cardIdx}`,
        img: card?.fields?.image?.fields?.file?.url,
        heading: card?.fields?.heading,
      })),
    );
  }, [home]);
  const Card = ({ item }) => (
    <Col xs={6} key={item.key}>
      <div className="serve-item">
        <img src={item.img} alt={item.heading || "Service Image"} />
        <p className="h5">{item.heading}</p>
      </div>
    </Col>
  );
  return (
    <section className="section WeServe-section">
      <Container>
        {/* content area */}
        <div className="serve-flex">
          <Row className="align-items-center">
            <Col lg={6} className="mb-lg-0 mb-5">
              {home?.items?.map(
                (item, index) =>
                  item.fields.heading && (
                    <div
                      className="main-title text-center"
                      key={`title-${index}`}
                    >
                      {documentToReactComponents(item?.fields?.weServeContent)}
                      <ContactButton text="Custom Request?" />
                    </div>
                  ),
              )}
            </Col>
            <Col lg={6}>
              <Row className="serve gy-2 gx-md-3 gx-2">
                {cards.map((c) => (
                  <Card item={c} key={c.key} />
                ))}
              </Row>
            </Col>
          </Row>
        </div>
        {/* view link */}
        {home?.items?.map((item, index) =>
          item.fields.viewLink && item.fields.viewLinkText ? (
            <div className="text-center d-none" key={`link-${index}`}>
              <a className="link icon" href={item.fields.viewLink}>
                {item.fields.viewLinkText}
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="15"
                  height="9"
                  viewBox="0 0 15 9"
                  fill="none"
                >
                  <path
                    d="M14.3536 4.85355C14.5488 4.65829 14.5488 4.34171 14.3536 4.14645L11.1716 0.964466C10.9763 0.769204 10.6597 0.769204 10.4645 0.964466C10.2692 1.15973 10.2692 1.47631 10.4645 1.67157L13.2929 4.5L10.4645 7.32843C10.2692 7.52369 10.2692 7.84027 10.4645 8.03553C10.6597 8.2308 10.9763 8.2308 11.1716 8.03553L14.3536 4.85355ZM0 4.5V5H14V4.5V4H0V4.5Z"
                    fill="#fff"
                  ></path>
                </svg>
              </a>
            </div>
          ) : null,
        )}
      </Container>
    </section>
  );
}
export default WeServe;
