"use client";

import React, { useEffect, useRef } from "react";
import { documentToReactComponents } from "@contentful/rich-text-react-renderer";
import { Container, Row, Col } from "react-bootstrap";
import ContactButton from "../Button/ContactButton";

function Development({ data }) {
  const lineRef = useRef(null);
  const timelineRef = useRef(null);

  useEffect(() => {
    let rafId = null;

    const update = () => {
      if (!timelineRef.current || !lineRef.current) return;
      const steps = timelineRef.current.querySelectorAll(".timeline-step");
      const timelineRect = timelineRef.current.getBoundingClientRect();
      const windowHeight = window.innerHeight;

      // line fill (same as before)
      const progress = Math.min(
        1,
        Math.max(
          0,
          (windowHeight - timelineRect.top) /
            (timelineRect.height + windowHeight)
        )
      );
      const percent = progress * 100;

      // compute pixel height from container
      const containerHeight = lineRef.current.parentElement.offsetHeight;
      const pxHeight = (percent / 100) * containerHeight;

      // set height directly in px
      lineRef.current.style.height = `${pxHeight}px`;

      // also expose it as CSS variable
      lineRef.current.style.setProperty("--height", `${pxHeight}px`);

      // find active step (nearest to center) and animate bottoms
      let activeIndex = 0;
      let minDistance = Infinity;
      const centerY = windowHeight / 2;
      const reach = windowHeight / 2; // distance at which progress -> 0

      steps.forEach((step, i) => {
        const stepRect = step.getBoundingClientRect();
        const stepCenter = stepRect.top + stepRect.height / 2;
        const distance = Math.abs(centerY - stepCenter);

        if (distance < minDistance) {
          minDistance = distance;
          activeIndex = i;
        }

        // progress: 1 when stepCenter == centerY, 0 when distance >= reach
        let stepProgress = 1 - Math.min(1, distance / reach);
        // optional: apply easing
        stepProgress = Math.max(0, Math.min(1, stepProgress));

        const bottom = step.querySelector(".timeline-bottom");
        if (bottom) {
          const full = bottom.scrollHeight || 0;
          // set height and opacity according to progress
          bottom.style.height = `${Math.round(stepProgress * full)}px`;
          bottom.style.opacity = `${stepProgress}`;
        }
      });

      // toggle active class
      steps.forEach((s, i) => {
        s.classList.toggle("active", i === activeIndex);
      });
    };

    const handleScroll = () => {
      if (rafId) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(update);
    };

    window.addEventListener("scroll", handleScroll);
    window.addEventListener("resize", handleScroll); // recalc on resize
    update(); // initial

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  if (!data?.items?.length) return null;

  const renderSteps = (steps = []) => (
    <div className="timeline" ref={timelineRef}>
      <div className="timeline-fill" ref={lineRef}></div>
      {steps.map((card, index) => (
        <div
          key={card.sys?.id || index}
          className={`timeline-step ${index === 0 ? "active" : ""}`}
        >
          <div className="timeline-content">
            <div className="timeline-top">
              <span className="step-label">Step {index + 1}</span>
              {card?.fields?.heading && (
                <h3 className="mb-4">{card.fields.heading}</h3>
              )}
            </div>
            <div className="timeline-bottom">
              {card?.fields?.description && (
                <div className="description mb-32">
                  {documentToReactComponents(card.fields.description)}
                </div>
              )}
              {card?.fields?.image?.fields?.file?.url && (
                <div className="step-img">
                  <img
                    className="radius"
                    src={`https:${card.fields.image.fields.file.url}`}
                    alt={card?.fields?.image?.fields?.title || "Step image"}
                  />
                </div>
              )}
            </div>
          </div>
        </div>
      ))}
    </div>
  );

  return (
    <section className="development-process-section pb-5">
      {data.items.map((item, itemIndex) => {
        const fields = item.fields || {};
        return (
          <Container key={item.sys?.id || `dev-${itemIndex}`}>
            <Row className="align-items-start">
              {/* Left column: Heading & Description */}
              <Col lg={6} className="sticky-scroll mb-lg-0 mb-5">
                <div className="main-title">
                  {fields.heading && <h2 className="mb-4">{fields.heading}</h2>}
                  {fields.maindescription && (
                    <div className="description ">
                      {documentToReactComponents(fields.maindescription)}
                    </div>
                  )}
                  <ContactButton className="mt-32" />
                </div>
              </Col>

              {/* Right column: Steps */}
              <Col lg={6} className="overflow-hidden">
                <div className="process-step">{renderSteps(fields.step)}</div>
              </Col>
            </Row>
          </Container>
        );
      })}
    </section>
  );
}

export default Development;

