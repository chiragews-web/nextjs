"use client";
import React, { useRef, useEffect, useState } from "react";
import { documentToReactComponents } from "@contentful/rich-text-react-renderer";
import { Container, Row, Col } from "react-bootstrap";
import Slider from "react-slick";
function Step({ home }) {
  const sliderRef = useRef(null);
  const [isMobile, setIsMobile] = useState(false);
  // Mobile detection
  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 767);
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);
  const AUTOPLAY_SPEED = 5000;
  const sliderSettings = {
    dots: true,
    arrows: false,
    infinite: true,
    speed: 700,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: AUTOPLAY_SPEED,
    swipe: true,
    pauseOnHover: false,
  };
  const getStepCards = (item) =>
    item?.fields?.stepBlock?.map((card, index) => (
      <div key={index} className="step-block">
        {card?.fields?.heading && (
          <>
            <p className="step-budge mb-0">
              <span>0{index + 1}</span>
              {card.fields.heading}
            </p>
            <div className="h2 mb-32">
              <span className="step-number pe-2">{index + 1}.</span>
              {card.fields.heading}
            </div>
          </>
        )}
        {card?.fields?.description && (
          <div className="mb-32">
            {documentToReactComponents(card.fields.description)}
          </div>
        )}
      </div>
    ));
  return (
    <section id="our-process" className="section step-section pt-0">
      <Container fluid="lg">
        <Row className="align-items-start">
          {home?.items?.map((item, index) => (
            <React.Fragment key={index}>
              <Col xxl={8} lg={7} md={6} className="sticky-scroll mb-md-0 mb-3">
                <div
                  className="main-title"
                  style={{
                    backgroundImage: `url(https:${item?.fields?.ourStepImage?.fields?.file?.url})`,
                  }}
                >
                  <div>
                    {item?.fields?.ourStepsHeading && (
                      <h2 className="text-white mb-md-4 mb-3">
                        {item.fields.ourStepsHeading}
                      </h2>
                    )}
                    {item?.fields?.stepDescription && (
                      <p className="pb-md-2">{item.fields.stepDescription}</p>
                    )}
                  </div>
                </div>
              </Col>
              <Col xxl={4} lg={5} md={6}>
                {isMobile ? (
                  <Slider
                    className="step-slider"
                    ref={sliderRef}
                    {...sliderSettings}
                    style={{ "--dotDuration": `${AUTOPLAY_SPEED}ms` }}
                  >
                    {getStepCards(item)}
                  </Slider>
                ) : (
                  getStepCards(item)
                )}
              </Col>
            </React.Fragment>
          ))}
        </Row>
      </Container>
    </section>
  );
}
export default Step;
