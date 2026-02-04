// import "./style.css";
import React, { useRef, useEffect, useState } from "react";
import { Container, Row, Col } from "react-bootstrap";
import { documentToReactComponents } from "@contentful/rich-text-react-renderer";
import Slider from "react-slick";
import ContactButton from "../Button/ContactButton";
function WhyChoose({ data }) {
  const sliderRef = useRef(null);
  const [isMobile, setIsMobile] = useState(
    typeof window !== "undefined" ? window.innerWidth <= 767 : false,
  );
  const [lockScroll, setLockScroll] = useState(false);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [touchStartY, setTouchStartY] = useState(0);
  // âœ… Detect mobile
  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 767);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);
  const chooseServices = (item) =>
    item?.fields?.chooseServices?.map((card, index) => (
      <div key={card.sys?.id || index} className="whychoose-service fs-16">
        {card.fields.image?.fields?.file?.url && (
          <img
            className="h-100"
            src={card.fields.image.fields.file.url}
            alt={card.fields.title || "Service image"}
          />
        )}
        {card.fields.heading && <h5 className="mb-4">{card.fields.heading}</h5>}
        {card.fields.description &&
          documentToReactComponents(card.fields.description)}
      </div>
    ));
  const sliderSettings = {
    dots: false,
    arrows: false,
    infinite: false,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    swipe: false, // controlled manually
    beforeChange: (_, next) => setCurrentSlide(next),
  };
  // âœ… Lock/unlock scroll only on mobile
  useEffect(() => {
    if (!isMobile) return;
    const section = document.getElementById("why-choose");
    if (!section) return;
    let isLocked = false;
    const handleScroll = () => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.offsetHeight;
      const scrollY = window.scrollY;
      const windowHeight = window.innerHeight;
      if (
        scrollY >= sectionTop &&
        scrollY < sectionTop + sectionHeight - windowHeight / 2
      ) {
        if (!isLocked) {
          setLockScroll(true);
          document.body.style.overflow = "hidden";
          isLocked = true;
        }
      } else {
        if (isLocked) {
          setLockScroll(false);
          document.body.style.overflow = "auto";
          isLocked = false;
        }
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
      document.body.style.overflow = "auto";
    };
  }, [isMobile]);
  // âœ… Scroll â†’ change slide (wheel)
  useEffect(() => {
    if (!lockScroll || !isMobile) return;
    const handleWheel = (e) => {
      e.preventDefault();
      const slider = sliderRef.current;
      if (!slider) return;
      if (e.deltaY > 0) {
        // scroll down
        if (currentSlide < slider.props.children.length - 1) {
          slider.slickNext();
        } else {
          // finished last slide â†’ unlock
          setLockScroll(false);
          document.body.style.overflow = "auto";
        }
      } else {
        // scroll up
        if (currentSlide > 0) {
          slider.slickPrev();
        } else {
          // first slide â†’ unlock
          setLockScroll(false);
          document.body.style.overflow = "auto";
        }
      }
    };
    window.addEventListener("wheel", handleWheel, { passive: false });
    return () => window.removeEventListener("wheel", handleWheel);
  }, [lockScroll, currentSlide, isMobile]);
  // âœ… Scroll â†’ change slide (touch)
  useEffect(() => {
    if (!lockScroll || !isMobile) return;
    const handleTouchStart = (e) => setTouchStartY(e.touches[0].clientY);
    const handleTouchMove = (e) => e.preventDefault();
    const handleTouchEnd = (e) => {
      const slider = sliderRef.current;
      if (!slider) return;
      const touchEndY = e.changedTouches[0].clientY;
      const deltaY = touchStartY - touchEndY;
      if (deltaY > 50) {
        if (currentSlide < slider.props.children.length - 1) {
          slider.slickNext();
        } else {
          setLockScroll(false);
          document.body.style.overflow = "auto";
        }
      } else if (deltaY < -50) {
        if (currentSlide > 0) {
          slider.slickPrev();
        } else {
          setLockScroll(false);
          document.body.style.overflow = "auto";
        }
      }
    };
    window.addEventListener("touchstart", handleTouchStart, { passive: false });
    window.addEventListener("touchmove", handleTouchMove, { passive: false });
    window.addEventListener("touchend", handleTouchEnd, { passive: false });
    return () => {
      window.removeEventListener("touchstart", handleTouchStart);
      window.removeEventListener("touchmove", handleTouchMove);
      window.removeEventListener("touchend", handleTouchEnd);
    };
  }, [lockScroll, currentSlide, touchStartY, isMobile]);
  return (
    <section id="why-choose" className="section whychoose-section">
      {data?.map((item) => (
        <Container key={item.sys?.id}>
          <Row className="main-title justify-content-between">
            <Col lg={6} className="mb-lg-0 mb-4">
              {item.fields.heading && (
                <h2
                  className="mb-0"
                  dangerouslySetInnerHTML={{ __html: item.fields.heading }}
                />
              )}
            </Col>
            <Col xxl={5} lg={6}>
              {item.fields.description && (
                <div className="description">
                  {documentToReactComponents(item.fields.description)}
                  <ContactButton className="mt-1" />
                </div>
              )}
            </Col>
          </Row>
          {/* âœ… Desktop vs Mobile */}
          {isMobile ? (
            <Slider
              ref={sliderRef}
              {...sliderSettings}
              className="whychoose-flex"
            >
              {chooseServices(item)}
            </Slider>
          ) : (
            <div className="whychoose-flex">{chooseServices(item)}</div>
          )}
        </Container>
      ))}
    </section>
  );
}
export default WhyChoose;
