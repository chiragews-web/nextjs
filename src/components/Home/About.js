"use client";
import React, { useEffect, useRef, useState } from "react";
import { documentToReactComponents } from "@contentful/rich-text-react-renderer";
import { Container, Row, Col } from "react-bootstrap";
import Slider from "react-slick";
import ContactButton from "../Button/ContactButton";
// import "../Healthcare/healthcare.css";
// import LogoSlider from "../Home/LogoSlider";
function About({ home }) {
  const sliderRef = useRef(null);
  const [isMounted, setIsMounted] = useState(false);
  // âœ… Mobile/Tablet check (initialize false to avoid SSR mismatch)
  const [isMobile, setIsMobile] = useState(false);
  useEffect(() => {
    setIsMounted(true);
    const handleResize = () => setIsMobile(window.innerWidth <= 1024);
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);
  // âœ… About Block slider / grid
  const getServiceCards = (item) => {
    const cards =
      item?.fields?.aboutBlock?.map((card) => (
        <div className="about-item" key={card?.sys?.id}>
          {card?.fields?.heading && <p className="h6">{card.fields.heading}</p>}
          {card?.fields?.description && (
            <div>{documentToReactComponents(card.fields.description)}</div>
          )}
        </div>
      )) || [];
    // âœ… Normal slider settings (no lock / no manual scroll)
    const logosettings = {
      dots: true,
      arrows: false,
      infinite: false,
      speed: 500,
      slidesToShow: 1,
      slidesToScroll: 1,
      swipe: true,
      draggable: true,
      responsive: [
        {
          breakpoint: 1024, // < 1024
          settings: { slidesToShow: 2 },
        },
        {
          breakpoint: 768, // < 768
          settings: { slidesToShow: 1 },
        },
      ],
    };
    return isMounted && isMobile ? (
      <Slider className="about-block" ref={sliderRef} {...logosettings}>
        {cards}
      </Slider>
    ) : (
      <div className="about-block">{cards}</div>
    );
  };
  return (
    <section id="about-us" className="section about-section">
      {home?.items?.map((item, index) => (
        <Container key={index}>
          <Row className="title-flex">
            <Col lg={9}>
              <div className="main-title">
                {item?.fields?.aboutHeading && (
                  <span className="sub-head mb-md-1 mb-2">
                    {item.fields.aboutHeading}
                  </span>
                )}
                {item?.fields?.aboutSubHeading && (
                  <h2 className="h3 mb-0">{item.fields.aboutSubHeading}</h2>
                )}
              </div>
            </Col>
            {item?.fields?.scheduleButton &&
              item?.fields?.scheduleButtonLink && (
                <Col lg={3} className="d-lg-block d-none">
                  <div className="button-block text-lg-end mt-lg-3 mt-4">
                    <ContactButton />
                  </div>
                </Col>
              )}
          </Row>
          {/* âœ… About Cards */}
          {getServiceCards(item)}
          {/* âœ… Mobile CTA */}
          <ContactButton className="mt-32 d-lg-none" />
          {/* âœ… Logo Slider */}
          {/* <LogoSlider item={item} /> */}
        </Container>
      ))}
    </section>
  );
}
export default About;
