import React from "react";
import { Row, Col } from "react-bootstrap";
import { documentToReactComponents } from "@contentful/rich-text-react-renderer";

function PortfolioCard({ content }) {
  const projectCards = (item) => {
    return (
      <div
        className="ourRecentWorkHomeBox ourPortfolioCardBox"
        style={{ backgroundColor: item?.fields?.color || "black" }}
        key={item?.fields?.id}
      >
        <Row>
          <Col xl={6}>
            <div>
              <img
                src={item?.fields?.smallIcons?.fields?.file?.url}
                alt={item?.fields?.id}
                className="portfolio_logo"
              />
              <div className="portfolio-content">
                {documentToReactComponents(item?.fields?.description)}
              </div>

              <div
                className="recentWorkButton d-flex gap-4 align-items-center"
                style={{ left: "28px" }}
              >
                <a
                  className="button button-large"
                  href={item?.fields?.visitSiteUrl}
                  target="_blank"
                  rel="noreferrer"
                >
                  Visit Site
                </a>
                {item?.fields?.viewCaseStudyUrl && (
                  <div>
                    <a
                      className="button button-large"
                      href={item?.fields?.viewCaseStudyUrl}
                      target="_blank"
                      rel="noreferrer"
                    >
                      <span>VIEW CASE STUDY</span>
                    </a>
                  </div>
                )}
              </div>
            </div>
          </Col>
          {item?.fields?.bigImage && (
            <Col xl={6}>
              <div className="portfolio_desktop">
                <img
                  src={item?.fields?.bigImage?.fields?.file?.url}
                  alt={item?.fields?.id}
                  className="img-size"
                />
              </div>
            </Col>
          )}
        </Row>
      </div>
    );
  };

  return (
    <div className="homeRecentWork1">
      <Row className="recentWorkListing">
        {content?.map((item, key) => (
          <React.Fragment key={key}>{projectCards(item)}</React.Fragment>
        ))}
      </Row>
    </div>
  );
}

export default PortfolioCard;
