// src/components/Global/ReviewLogoInfo.js
"use client";
import React, { useState, useEffect } from "react";
import Slider from "react-slick";
import { reviewLogos } from "./Content";

export default function ReviewLogoInfo({ className = "" }) {
  const [isMounted, setIsMounted] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [isLightHeader, setIsLightHeader] = useState(false);

  // Mobile detection
  useEffect(() => {
    setIsMounted(true);
    const update = () => setIsMobile(window.innerWidth <= 767);
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  // 🔑 Detect light header from body class
  useEffect(() => {
    const updateHeaderMode = () => {
      setIsLightHeader(document.body.classList.contains("light-header"));
    };

    updateHeaderMode();

    const observer = new MutationObserver(updateHeaderMode);
    observer.observe(document.body, {
      attributes: true,
      attributeFilter: ["class"],
    });

    return () => observer.disconnect();
  }, []);

  const sliderSettings = {
    dots: false,
    arrows: false,
    infinite: true,
    slidesToShow: 3,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 2000,
    responsive: [{ breakpoint: 480, settings: { slidesToShow: 3 } }],
  };

  // 🔁 Helper to resolve correct icon
  const getLogoIcon = (logo) => {
    if (logo.id === "upwork") {
      return isLightHeader ? logo.iconDark : logo.iconLight;
    }
    return logo.icon;
  };

  // Desktop
  const desktopView = reviewLogos.map((logo) => (
    <div key={logo.id} className="review-logo-item">
      <img
        src={getLogoIcon(logo).src}
        alt={logo.subtext || logo.id}
        className="img-fluid"
      />
    </div>
  ));

  // Mobile
  const mobileView = (
    <Slider {...sliderSettings}>
      {reviewLogos.map((logo) => (
        <div key={logo.id} className="review-logo-item text-center">
          <img
            src={getLogoIcon(logo).src}
            alt={logo.subtext || logo.id}
            className="img-fluid"
          />
        </div>
      ))}
    </Slider>
  );

  return (
    <div className={`review-logo ${className}`}>
      {isMounted && isMobile ? mobileView : desktopView}
    </div>
  );
}
