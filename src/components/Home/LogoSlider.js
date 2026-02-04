"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Slider from "react-slick";

function LogoSlider({ item }) {
  const logos =
    item?.fields?.logosImage?.filter((c) => c?.fields?.file?.url) || [];

  const wrapRef = useRef(null);
  const [wrapWidth, setWrapWidth] = useState(0);

  // measure container width (not window width)
  useEffect(() => {
    if (!wrapRef.current) return;

    const el = wrapRef.current;

    const update = () => setWrapWidth(el.getBoundingClientRect().width || 0);
    update();

    // ResizeObserver (best)
    let ro;
    if (typeof ResizeObserver !== "undefined") {
      ro = new ResizeObserver(() => update());
      ro.observe(el);
    } else {
      // fallback
      window.addEventListener("resize", update);
    }

    return () => {
      if (ro) ro.disconnect();
      else window.removeEventListener("resize", update);
    };
  }, []);

  const slidesToShow = useMemo(() => {
    const len = logos.length || 1;

    let base = 6;
    if (wrapWidth <= 480) base = 3;
    else if (wrapWidth <= 768) base = 3;
    else if (wrapWidth <= 1024) base = 4;

    return Math.min(base, len);
  }, [wrapWidth, logos.length]);

  const settings = useMemo(
    () => ({
      dots: false,
      arrows: false,
      infinite: logos.length > slidesToShow,
      autoplay: logos.length > slidesToShow,
      autoplaySpeed: 0,
      speed: 6000,
      cssEase: "linear",
      slidesToShow,
      slidesToScroll: 1,
      pauseOnHover: false,
      swipeToSlide: true,
      touchMove: true,
    }),
    [logos.length, slidesToShow]
  );

  if (!logos.length) return null;

  return (
    <div ref={wrapRef} className="logo-slider mt-4">
      {/* key forces slick to recalc when slidesToShow changes */}
      <Slider key={`${slidesToShow}-${logos.length}`} {...settings}>
        {logos.map((card, i) => (
          <div className="logo-item text-center" key={card?.sys?.id || i}>
            <img
              src={`https:${card.fields.file.url}`}
              alt={card.fields.title || "Logo"}
              className="img-fluid mx-auto"
              style={{ maxHeight: 80, objectFit: "contain" }}
            />
          </div>
        ))}
      </Slider>
    </div>
  );
}

export default LogoSlider;

