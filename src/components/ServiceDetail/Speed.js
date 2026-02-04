"use client";
import { documentToReactComponents } from "@contentful/rich-text-react-renderer";
import "./service.css";
import React, { useRef } from "react";
import Slider from "react-slick";
import { Container, Row, Col } from "react-bootstrap";
import ContactButton from "../Button/ContactButton";
function Speed({ heading, description, sliderBlock = [], speedList = [] }) {
  const sliderRef = useRef(null);
  const sectionRef = useRef(null);
  // Check if any content is available and decide whether to render the section
  const shouldRenderSection =
    heading || description || sliderBlock.length > 0 || speedList.length > 0;
  // If none of the fields have content, return null to hide the section
  if (!shouldRenderSection) {
    return null;
  }
  // Slick slider settings
  const AUTOPLAY_SPEED = 5000; // 5s fill -> then slide change
  const sliderSettings = {
    dots: true,
    arrows: false,
    infinite: false,
    speed: 700,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: AUTOPLAY_SPEED,
    swipe: true,
    pauseOnHover: false,
  };
  const renderSliderBlock = () => {
    if (!sliderBlock.length) return null;
    return (
      <Slider
        className="speed-slider"
        ref={sliderRef}
        {...sliderSettings}
        style={{ "--dotDuration": `${AUTOPLAY_SPEED}ms` }}
      >
        {sliderBlock.map((card, index) => (
          <Row className="d-flex g-0 speed-item" key={card.sys?.id || index}>
            <Col md={6}>
              <div className="speed-content">
                {card.fields?.heading && (
                  <h3 className="h5 mb-md-4 mb-3">{card.fields.heading}</h3>
                )}
                {card.fields?.description &&
                  documentToReactComponents(card.fields.description)}
                {card?.fields?.logos?.some(
                  (asset) => asset?.fields?.file?.url
                ) && (
                  <div className="service-logo-block mt-5">
                    {card?.fields?.logos?.map((asset, i) => {
                      const imgUrl = asset?.fields?.file?.url
                        ? `https:${asset.fields.file.url}`
                        : null;
                      if (!imgUrl) return null;
                      return (
                        <div
                          key={asset?.sys?.id || i}
                          className="service-logo rounded-pill"
                        >
                          <img
                            src={imgUrl}
                            alt={asset?.fields?.title || "Tech logo"}
                          />
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            </Col>
            {card.fields?.image?.fields?.file?.url && (
              <Col md={6} className="speed-img">
                <img
                  src={card.fields.image.fields.file.url}
                  alt={card.fields.title || "Service image"}
                />
              </Col>
            )}
          </Row>
        ))}
      </Slider>
    );
  };
  const renderSpeedList = () => {
    if (!speedList.length) return null;
    return (
      <div className="speed-list">
        {speedList.map((item, index) => (
          <div key={item.sys?.id || index} className="speed-list-item">
            <div className="speed-list-box">
              {item.fields?.heading && (
                <p className="h5 mb-xxl-4 mb-3">{item.fields.heading}</p>
              )}
              {item.fields?.description &&
                documentToReactComponents(item.fields.description)}
            </div>
          </div>
        ))}
      </div>
    );
  };
  return shouldRenderSection ? (
    <section className="section speed-section" ref={sectionRef}>
      <Container>
        {/* Render the heading */}
        {heading && (
          <div className="main-title text-center mx-auto">
            {documentToReactComponents(heading)}
          </div>
        )}
        {renderSliderBlock()}
        {/* Conditionally render description and speed list */}
        {description && speedList.length > 0 && (
          <Row className="bottom-block align-items-start">
            {description && description.content?.length > 0 && (
              <Col lg={7} className="sticky-scroll mb-lg-0 mb-5">
                <div className="description h5 mb-0">
                  {documentToReactComponents(description)}
                  <ContactButton
                    className="mt-lg-4 mt-2"
                    text={"Book your free consultation call now!"}
                  />
                </div>
              </Col>
            )}
            {speedList.length > 0 && (
              <Col lg={5} className="ms-auto">
                {renderSpeedList()}
              </Col>
            )}
          </Row>
        )}
      </Container>
    </section>
  ) : null; // If heading is empty, return null and don't render the section
}
export default Speed;
