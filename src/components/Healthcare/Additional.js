import "./healthcare.css";
import React, { useState, useEffect } from "react";
import { documentToReactComponents } from "@contentful/rich-text-react-renderer";
import { Container } from "react-bootstrap";
function Additional({ healthcare }) {
  const [activeId, setActiveId] = useState(null);
  const [isMobile, setIsMobile] = useState(
    typeof window !== "undefined" ? window.innerWidth < 1025 : false
  );
  // âœ… Handle resize
  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 1025);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);
  // âœ… Default active block on mobile
  useEffect(() => {
    if (isMobile && healthcare?.items?.length > 0) {
      const firstItem = healthcare.items[0]?.fields?.additionalBlock?.[0];
      if (firstItem) setActiveId(firstItem.sys.id);
    } else {
      setActiveId(null); // reset on desktop
    }
  }, [healthcare, isMobile]);
  const getAdditional = (item) => {
    return item?.fields?.additionalBlock?.map((card, index) => {
      const count = index + 1;
      const isActive = activeId === card.sys.id;
      return (
        <div
          key={card.sys.id}
          className={`additional-item ${isMobile && isActive ? "active" : ""}`}
          onClick={() => isMobile && setActiveId(card.sys.id)}
        >
          {/* Link at top */}
          {card.fields.lickUrl && (
            <a className="link" href={card.fields.lickUrl}>
              {card.fields.linkText}
            </a>
          )}
          {/* Heading / count */}
          <div className="content">
            <span className="h5 count mb-0">
              {count < 10 ? `0${count}` : count}
            </span>
            <div className="heading-item">
              {card?.fields?.heading && (
                <h3 className="mb-0">{card?.fields?.heading}</h3>
              )}
            </div>
          </div>
          {/* âœ… Description: always show on desktop, toggle on mobile */}
          {((isMobile && isActive) || !isMobile) &&
            card?.fields?.description && (
              <div className="description">
                {documentToReactComponents(card?.fields?.description)}
              </div>
            )}
          {/* Link bottom */}
          {((isMobile && isActive) || !isMobile) &&
            card?.fields?.linkText &&
            card?.fields?.lickUrl && (
              <div className="link-block text-lg-end">
                <a className="link icon" href={card.fields.lickUrl}>
                  {card.fields.linkText}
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
              </div>
            )}
        </div>
      );
    });
  };
  return (
    <section className="section solution-section pt-0">
      {healthcare?.items?.map((item, index) => (
        <Container key={index}>
          <div className="main-title text-center mb-md-5 mb-4 pb-lg-2">
            {item?.fields?.additionalTitle && (
              <span className="sub-head">{item.fields.additionalTitle}</span>
            )}
            {item?.fields?.additionalHeading && (
              <h2
                dangerouslySetInnerHTML={{
                  __html: item.fields.additionalHeading,
                }}
              />
            )}
          </div>
          <div className="additional-block">{getAdditional(item)}</div>
        </Container>
      ))}
    </section>
  );
}
export default Additional;
