"use client";
import React, { useEffect, useMemo, useState, useCallback } from "react";
import "./portfolio.css";
import { Container, Col, Row } from "react-bootstrap";
import useContentful from "../../useContentful";
import icon from "../../assets/healthcare/faq-icon.svg";
function PortfolioList() {
  const [content, setContent] = useState([]);
  const [includes, setIncludes] = useState(null);
  const [selectedIndustry, setSelectedIndustry] = useState("all");
  const [selectedTechnology, setSelectedTechnology] = useState("all");
  const [visibleCount, setVisibleCount] = useState(2);
  const [openFilter, setOpenFilter] = useState("industry");
  const { getPortfolioLandingPage } = useContentful();
  /* -------------------------------
     Fetch data
  -------------------------------- */
  useEffect(() => {
    getPortfolioLandingPage().then((res) => {
      setContent(res?.items || []);
      setIncludes(res?.includes || null);
    });
  }, [getPortfolioLandingPage]);
  /* Reset pagination on filter change */
  useEffect(() => {
    setVisibleCount(8);
  }, [selectedIndustry, selectedTechnology]);
  /* -------------------------------
     Resolve linked entries (FIXED)
  -------------------------------- */
  const resolveEntry = useCallback(
    (id) => includes?.Entry?.find((e) => e.sys.id === id) || null,
    [includes],
  );
  /* -------------------------------
     Build Industry Filter List
  -------------------------------- */
  const industries = useMemo(() => {
    const map = new Map();
    content.forEach((item) => {
      item.fields.portfolioList.forEach((card) => {
        card.fields.industryItem?.forEach((ref) => {
          const industry = resolveEntry(ref.sys.id);
          if (industry) {
            map.set(industry.sys.id, industry.fields.name);
          }
        });
      });
    });
    return Array.from(map, ([id, name]) => ({ id, name }));
  }, [content, resolveEntry]);
  /* -------------------------------
     Build Technology Filter List
  -------------------------------- */
  const technologies = useMemo(() => {
    const map = new Map();
    content.forEach((item) => {
      item.fields.portfolioList.forEach((card) => {
        card.fields.technologiesName?.forEach((ref) => {
          const tech = resolveEntry(ref.sys.id);
          if (tech) {
            map.set(tech.sys.id, tech.fields.name);
          }
        });
      });
    });
    return Array.from(map, ([id, name]) => ({ id, name }));
  }, [content, resolveEntry]);
  /* -------------------------------
     Render Portfolio Cards
  -------------------------------- */
  const portfolioCards = (item) => {
    const filtered =
      item.fields.portfolioList?.filter((card) => {
        const industryMatch =
          selectedIndustry === "all" ||
          card.fields.industryItem?.some(
            (ref) => ref.sys.id === selectedIndustry,
          );
        const technologyMatch =
          selectedTechnology === "all" ||
          card.fields.technologiesName?.some(
            (ref) => ref.sys.id === selectedTechnology,
          );
        return industryMatch && technologyMatch;
      }) || [];
    return filtered.slice(0, visibleCount).map((card) => (
      <Col lg={6} key={card.sys.id}>
        <div className="portfolio-list">
          {card?.fields?.image?.fields?.file?.url && (
            <div className="portfolio-img">
              <span></span>
              <img
                className="img-fluid w-100 object-cover"
                src={`https:${card.fields.image.fields.file.url}`}
                alt={card.fields.image.fields.title || "Portfolio image"}
              />
            </div>
          )}
          <div className="portfolio-content mt-md-4 mt-3">
            <div className="text-blue d-flex flex-wrap gap-2 mb-2">
              {/* Industry */}
              {card.fields.industryItem?.map((ref) => {
                const industry = resolveEntry(ref.sys.id);
                return (
                  industry && (
                    <span className="industry" key={industry.sys.id}>
                      {industry.fields.name}
                    </span>
                  )
                );
              })}
              {card.fields.technologiesName?.length > 0 && <span>|</span>}
              {/* Technology */}
              {card.fields.technologiesName?.map((ref) => {
                const tech = resolveEntry(ref.sys.id);
                return (
                  tech && (
                    <span className="technology-tag" key={tech.sys.id}>
                      {tech.fields.name}
                    </span>
                  )
                );
              })}
            </div>
            {card.fields.heading && <h3>{card.fields.heading}</h3>}
          </div>
        </div>
      </Col>
    ));
  };
  /* -------------------------------
     Render Page
  -------------------------------- */
  return (
    <>
      {content.map((item) => (
        <section className="section portfoliolist-section" key={item.sys.id}>
          <Container>
            <Row className="align-items-start">
              {/* LEFT FILTERS */}
              <Col xxl={3} lg={4} md={5} className="mb-md-0 mb-4 sticky-scroll">
                {/* INDUSTRIES */}
                <div className="industry-filter mb-4">
                  <button
                    className="filter-header d-flex justify-content-between w-100 h4 border-0 mb-0"
                    onClick={() =>
                      setOpenFilter(
                        openFilter === "industry" ? null : "industry",
                      )
                    }
                  >
                    Industries
                    <span
                      className={`arrow ${
                        openFilter === "industry" ? "d-none" : "d-flex"
                      }`}
                    >
                      <img src={icon} alt="" />
                    </span>
                  </button>
                  {openFilter === "industry" && (
                    <div className="filter-body pt-4">
                      <button
                        className={`filter-btn h5 ${
                          selectedIndustry === "all" ? "active" : ""
                        }`}
                        onClick={() => setSelectedIndustry("all")}
                      >
                        All Industries
                      </button>
                      {industries.map((ind) => (
                        <button
                          key={ind.id}
                          className={`filter-btn h5 ${
                            selectedIndustry === ind.id ? "active" : ""
                          }`}
                          onClick={() => setSelectedIndustry(ind.id)}
                        >
                          {ind.name}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
                {/* TECHNOLOGIES */}
                <div className="industry-filter">
                  <button
                    className="filter-header d-flex justify-content-between w-100 h4 border-0 mb-0"
                    onClick={() =>
                      setOpenFilter(
                        openFilter === "technology" ? null : "technology",
                      )
                    }
                  >
                    Technologies
                    <span
                      className={`arrow ${
                        openFilter === "technology" ? "d-none" : "d-flex"
                      }`}
                    >
                      <img src={icon} alt="" />
                    </span>
                  </button>
                  {openFilter === "technology" && (
                    <div className="filter-body pt-4">
                      <button
                        className={`filter-btn h5 ${
                          selectedTechnology === "all" ? "active" : ""
                        }`}
                        onClick={() => setSelectedTechnology("all")}
                      >
                        All Technologies
                      </button>
                      {technologies.map((tech) => (
                        <button
                          key={tech.id}
                          className={`filter-btn h5 ${
                            selectedTechnology === tech.id ? "active" : ""
                          }`}
                          onClick={() => setSelectedTechnology(tech.id)}
                        >
                          {tech.name}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </Col>
              {/* RIGHT CARDS */}
              <Col xxl={9} lg={8} md={7}>
                <Row className="portfolio-row ps-lg-5">
                  {portfolioCards(item)}
                </Row>
                {/* LOAD MORE */}
                {item.fields.portfolioList.length > visibleCount && (
                  <div className="mt-5 text-center">
                    <button
                      className="button button-large btn"
                      onClick={() => setVisibleCount((prev) => prev + 8)}
                    >
                      Load More...
                    </button>
                  </div>
                )}
              </Col>
            </Row>
          </Container>
        </section>
      ))}
    </>
  );
}
export default PortfolioList;
