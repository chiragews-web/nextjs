"use client";
import React, { useState, useEffect, useRef } from "react";
import { documentToReactComponents } from "@contentful/rich-text-react-renderer";
import { Container, Row, Col } from "react-bootstrap";
import Slider from "react-slick";
function Home({ home }) {
  const [isMobile, setIsMobile] = useState(false);
  const bannerBlockRef = useRef(null);
  const bannerLogoRef = useRef(null);
  // Track window width
  useEffect(() => {
    const update = () => setIsMobile(window.innerWidth <= 767);
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);
  // Force Slick to recalc when data is ready
  useEffect(() => {
    if (home?.items?.length) {
      if (bannerBlockRef.current) {
        bannerBlockRef.current.slickGoTo(0);
      }
      if (bannerLogoRef.current) {
        bannerLogoRef.current.slickGoTo(0);
      }
      // Force slick to recalc widths
      setTimeout(() => {
        window.dispatchEvent(new Event("resize"));
      }, 100);
    }
    // console.log("Banner Logos:", home?.items?.[0]?.fields?.bannerLogos);
  }, [home]);
  const getServiceCards = (item) =>
    item?.fields?.bannerCard?.map((card) => (
      <Col lg={4} key={card.sys.id}>
        <div className="banner-item text-center">
          {card?.fields?.heading && (
            <p className="h6 text-white mb-20">{card.fields.heading}</p>
          )}
          {card?.fields?.description && (
            <div className="text-white text-center">
              {documentToReactComponents(card.fields.description)}
            </div>
          )}
        </div>
      </Col>
    ));
  // Slider settings for banner-logo (3 slides per view)
  const bannerLogoSliderSettings = {
    dots: false,
    arrows: false,
    infinite: true,
    slidesToShow: 3,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3000,
    responsive: [{ breakpoint: 480, settings: { slidesToShow: 2 } }],
  };
  // Slider settings for banner-block (1 slide per card)
  const bannerBlockSliderSettings = {
    dots: false,
    arrows: false,
    infinite: false,
    slidesToShow: 1.3,
    slidesToScroll: 1,
    autoplay: false,
  };
  if (!home?.items?.length) {
    return null; // or a loading spinner
  }
  return (
    <section className="banner-section border">
      <Container>
        {home.items.map((item, index) => (
          <div
            className="main-title text-center mx-auto mb-xxl-5 mb-4"
            key={index}
          >
            {item.fields.heading && (
              <h1 className="text-white fw-bold text-center mb-4 pb-2">
                {item.fields.heading}
              </h1>
            )}
            {item.fields.bannerButtonLink && item.fields.bannerButtonText && (
              <a
                className="button button-large button-white"
                href={item.fields.bannerButtonLink}
              >
                {item.fields.bannerButtonText}
              </a>
            )}
          </div>
        ))}
        {home.items.map((item, index) =>
          isMobile ? (
            <Slider
              key={`block-mobile-${index}`}
              ref={bannerBlockRef}
              className="banner-block"
              {...bannerBlockSliderSettings}
            >
              {getServiceCards(item)}
            </Slider>
          ) : (
            <Row
              key={`block-desktop-${index}`}
              className="banner-block justify-content-between"
            >
              {getServiceCards(item)}
            </Row>
          ),
        )}
        {home.items.map((item, index) =>
          isMobile ? (
            <Slider
              ref={bannerLogoRef}
              className="banner-logo"
              key={`logo-${index}`}
              {...bannerLogoSliderSettings}
            >
              {Array.isArray(item?.fields?.bannerLogos) &&
                item.fields.bannerLogos.map((logo) => {
                  const imageUrl = logo?.fields?.file?.url;
                  if (!imageUrl) return null;
                  return (
                    <div className="logo-item text-center" key={logo.sys.id}>
                      <img
                        src={`https:${imageUrl}`}
                        alt={logo.fields.title || "Banner Logo"}
                        loading="lazy"
                      />
                    </div>
                  );
                })}
            </Slider>
          ) : (
            <div key={`logo-${index}`} className="banner-logo mx-auto">
              {Array.isArray(item?.fields?.bannerLogos) &&
                item.fields.bannerLogos.map((logo) => {
                  const imageUrl = logo?.fields?.file?.url;
                  if (!imageUrl) return null;
                  return (
                    <div className="logo-item text-center" key={logo.sys.id}>
                      <img
                        src={`https:${imageUrl}`}
                        alt={logo.fields.title || "Banner Logo"}
                        loading="lazy"
                      />
                    </div>
                  );
                })}
            </div>
          ),
        )}
      </Container>
    </section>
  );
}
export default Home;
