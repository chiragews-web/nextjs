"use client";
import React, { useState, useEffect } from "react";
import { documentToReactComponents } from "@contentful/rich-text-react-renderer";
import { Container, Row, Col } from "react-bootstrap";
import Slider from "react-slick";
function Portfolio({ home }) {
  const [isSlider, setIsSlider] = useState(false);
  useEffect(() => {
    const update = () => setIsSlider(window.innerWidth <= 1024);
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);
  const portfolioCards = (item) => {
    return item?.fields?.portfolioWork?.map((card) => (
      <Col lg={6} key={card.sys.id}>
        <div className="portfolio-item h-100">
          <Row className="g-0 h-100">
            <Col md={5}>
              {card?.fields?.image?.fields?.file?.url && (
                <div className="portfolio-img h-100">
                  <img
                    className="img-fluid h-100 object-cover"
                    src={`https:${card.fields.image.fields.file.url}`}
                    alt={card.fields.image.fields.title || "img"}
                  />
                </div>
              )}
            </Col>
            <Col md={7}>
              <div className="portfolio-content">
                <div>
                  {card?.fields?.industry && (
                    <div className="mb-xxl-4 mb-md-3 mb-32">
                      <p className="industry">{card.fields.industry}</p>
                    </div>
                  )}
                  {card?.fields?.heading && (
                    <h3 className="h5 text-dark mb-md-4 mb-2">
                      {card.fields.heading}
                    </h3>
                  )}
                  {card?.fields?.description && (
                    <div className="description mb-xxl-4 mb-md-3 mb-32">
                      {documentToReactComponents(card.fields.description)}
                    </div>
                  )}
                  {card?.fields?.technologyImage && (
                    <div className="technology-block d-flex">
                      {card.fields.technologyImage.map(
                        (img) =>
                          img?.fields?.file?.url && (
                            <div
                              key={img.sys.id || img.fields.file.url}
                              className="technology-img"
                            >
                              <img
                                className="img-fluid"
                                src={`https:${img.fields.file.url}`}
                                alt={img.fields.title}
                              />
                            </div>
                          ),
                      )}
                    </div>
                  )}
                </div>
                <div className="portfolio-link">
                  {card?.fields?.country && (
                    <p className="text-dark mb-0">
                      Country : {card.fields.country}
                    </p>
                  )}
                  {card?.fields?.link && (
                    <a
                      className="link icon"
                      href={card.fields.link}
                      target="_blank"
                      rel="noreferrer"
                    >
                      VIEW WORK
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="15"
                        height="9"
                        viewBox="0 0 15 9"
                        fill="none"
                      >
                        <path
                          d="M14.3536 4.85355C14.5488 4.65829 14.5488 4.34171 14.3536 4.14645L11.1716 0.964466C10.9763 0.769204 10.6597 0.769204 10.4645 0.964466C10.2692 1.15973 10.2692 1.47631 10.4645 1.67157L13.2929 4.5L10.4645 7.32843C10.2692 7.52369 10.2692 7.84027 10.4645 8.03553C10.6597 8.2308 10.9763 8.2308 11.1716 8.03553L14.3536 4.85355ZM0 4.5V5H14V4.5V4H0V4.5Z"
                          fill="#508FFF"
                        ></path>
                      </svg>
                    </a>
                  )}
                </div>
              </div>
            </Col>
          </Row>
        </div>
      </Col>
    ));
  };
  const renderPortfolioCards = (item) => {
    if (isSlider) {
      const settings = {
        dots: false,
        arrows: false,
        infinite: true,
        slidesToShow: 1,
        slidesToScroll: 1,
      };
      return <Slider {...settings}>{portfolioCards(item)}</Slider>;
    } else {
      return <Row className="workflow-flex gy-4">{portfolioCards(item)}</Row>;
    }
  };
  return (
    <section id="portfolio" className="section portfolio-section">
      {home?.items?.map((item) => (
        <Container fluid="lg" key={item.sys.id}>
          <div className="main-title text-center mb-32">
            <p className="sub-head mb-1">{item.fields.portfolio}</p>
            <h2 className="h1 mb-0">{item.fields.portfolioHeading}</h2>
          </div>
          {renderPortfolioCards(item)}
          {item.fields.portfolioButtonText &&
            item.fields.portfolioButtonLink && (
              <div className="text-center mt-32 d-lg-none">
                <a
                  className="button button-large"
                  href={item.fields.portfolioButtonLink}
                >
                  {item.fields.portfolioButtonText}
                </a>
              </div>
            )}
        </Container>
      ))}
    </section>
  );
}
export default Portfolio;
