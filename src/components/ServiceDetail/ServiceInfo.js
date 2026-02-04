"use client";
import { documentToReactComponents } from "@contentful/rich-text-react-renderer";
import "./service.css";
import React, { useRef, useEffect, useState } from "react";
import Slider from "react-slick";
import { Container, Row, Col } from "react-bootstrap";
import ContactButton from "../Button/ContactButton";
function ServiceInfo({
  heading,
  description,
  servicesInfo = [],
  techPartnerBlock = [],
}) {
  const sliderRef = useRef(null);
  const sectionRef = useRef(null);
  const currentSlideRef = useRef(0);
  /* =========================
     DESKTOP DETECTION (1024+)
  ========================== */
  const [isDesktop, setIsDesktop] = useState(false);
  useEffect(() => {
    const mediaQuery = window.matchMedia("(min-width: 1024px)");
    const handleChange = (e) => setIsDesktop(e.matches);
    setIsDesktop(mediaQuery.matches);
    mediaQuery.addEventListener("change", handleChange);
    return () => mediaQuery.removeEventListener("change", handleChange);
  }, []);
  /* =========================
     TECH PARTNER SLIDER
  ========================== */
  const techSliderSettings = {
    dots: true,
    arrows: false,
    infinite: false,
    speed: 700,
    slidesToShow: 1.1,
    slidesToScroll: 1,
    autoplay: false,
    swipe: true,
    beforeChange: (_old, next) => {
      currentSlideRef.current = next;
    },
    responsive: [
      {
        breakpoint: 768,
        settings: { slidesToShow: 1 },
      },
    ],
  };
  /* =========================
     SERVICES SLIDER (DESKTOP)
  ========================== */
  const serviceSliderSettings = {
    dots: false,
    arrows: false,
    infinite: false,
    speed: 600,
    slidesToShow: 3,
    slidesToScroll: 1,
    swipe: true,
  };
  /* =========================
     SCROLL â†’ SLIDER CONTROL
  ========================== */
  useEffect(() => {
    if (!techPartnerBlock.length) return;
    const handleWheel = (e) => {
      const section = sectionRef.current;
      const slider = sliderRef.current;
      if (!section || !slider) return;
      if (window.innerWidth < 992) return;
      const rect = section.getBoundingClientRect();
      const isPinned = rect.top <= 0 && rect.top >= -5;
      if (!isPinned) return;
      const current = currentSlideRef.current;
      const lastIndex = techPartnerBlock.length - 1;
      if (e.deltaY > 0 && current < lastIndex) {
        e.preventDefault();
        slider.slickNext();
      }
      if (e.deltaY < 0 && current > 0) {
        e.preventDefault();
        slider.slickPrev();
      }
    };
    window.addEventListener("wheel", handleWheel, { passive: false });
    return () => window.removeEventListener("wheel", handleWheel);
  }, [techPartnerBlock.length]);
  /* =========================
     SERVICES INFO BLOCK
  ========================== */
  const ServicesInfo = () => {
    if (!servicesInfo.length) return null;
    const cards = servicesInfo.map((card, index) => (
      <div key={card.sys?.id || index} className="whychoose-service fs-16">
        {card.fields.image?.fields?.file?.url && (
          <img
            src={card.fields.image.fields.file.url}
            alt={card.fields.heading || "Service image"}
          />
        )}
        {card.fields.heading && (
          <h5 className="mb-xxl-4 mb-3">{card.fields.heading}</h5>
        )}
        {card.fields.description &&
          documentToReactComponents(card.fields.description)}
      </div>
    ));
    // Desktop â†’ Slider
    if (isDesktop) {
      return (
        <Slider {...serviceSliderSettings} className="servicesinfo-slider">
          {cards}
        </Slider>
      );
    }
    // Mobile / Tablet â†’ Normal layout
    return <>{cards}</>;
  };
  /* =========================
     TECH PARTNER BLOCK
  ========================== */
  const TechPartnerBlock = () => {
    if (!techPartnerBlock.length) return null;
    return (
      <Slider
        ref={sliderRef}
        {...techSliderSettings}
        className="techpartner-slider"
      >
        {techPartnerBlock.map((item, index) => (
          <div key={item.sys?.id || index} className="techpartner-card fs-16">
            {item.fields.image?.fields?.file?.url && (
              <img
                src={item.fields.image.fields.file.url}
                alt={item.fields.heading || "Tech Partner image"}
              />
            )}
            {item.fields.heading && (
              <h5 className="mb-3 mt-3">{item.fields.heading}</h5>
            )}
            {item.fields.description &&
              documentToReactComponents(item.fields.description)}
          </div>
        ))}
      </Slider>
    );
  };
  /* =========================
     JSX
  ========================== */
  return (
    <section
      className="section serviceinfo-section whychoose-section border"
      ref={sectionRef}
    >
      <Container>
        <Row className="justify-content-end">
          <Col lg={5} className="main-title mb-lg-0 mb-4">
            <h2 dangerouslySetInnerHTML={{ __html: heading }} />
            <div className="description">
              {documentToReactComponents(description)}
            </div>
            <div className="btn-block mt-4">
              <ContactButton />
            </div>
          </Col>
          {servicesInfo.length > 0 && (
            <Col xxl={7} lg={6}>
              <div className="whychoose-flex mt-xxl-0 mt-5">
                <ServicesInfo />
              </div>
            </Col>
          )}
          {techPartnerBlock.length > 0 && (
            <Col xxl={7} className="mt-4">
              <div className="techpartner-slider-wrap">
                <TechPartnerBlock />
              </div>
            </Col>
          )}
        </Row>
      </Container>
    </section>
  );
}
export default ServiceInfo;
