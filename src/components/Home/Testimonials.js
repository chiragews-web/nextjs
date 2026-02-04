"use client";

import React, { useEffect, useRef, useState } from "react";
import { Container } from "react-bootstrap";

// Static content
import { heading } from "../Global/TestimonialsContent";

function Testimonials() {
  const widgetRef = useRef(null);
  const [isWidgetLoaded, setIsWidgetLoaded] = useState(false);

  useEffect(() => {
    if (!widgetRef.current) return;

    let cancelled = false;

    const widgetContainer = widgetRef.current;

    // Function to manually create the Clutch widget iframe
    const createClutchWidget = () => {
      // Clear any existing content
      widgetContainer.innerHTML = "";
      setIsWidgetLoaded(false);

      // Get widget configuration from data attributes
      const widgetType =
        widgetContainer.getAttribute("data-widget-type") || "12";
      const companyId =
        widgetContainer.getAttribute("data-clutchcompany-id") || "2328616";
      const height = widgetContainer.getAttribute("data-height") || "375";
      const reviews = widgetContainer.getAttribute("data-reviews") || "";
      const nofollow = widgetContainer.getAttribute("data-nofollow") || "false";
      const expandifr =
        widgetContainer.getAttribute("data-expandifr") || "true";

      // Construct the Clutch widget URL
      const baseUrl = "https://widget.clutch.co";
      const widgetUrl = `${baseUrl}/widgets/get/${widgetType}?ref=${encodeURIComponent(
        window.location.href
      )}&uid=${companyId}&theme=${widgetType}&reviews=${reviews}&nofollow=${nofollow}&expandifr=${expandifr}`;

      // Create the iframe element
      const iframe = document.createElement("iframe");
      iframe.src = widgetUrl;
      iframe.width = "100%";
      iframe.height = height;
      iframe.frameBorder = "0";
      iframe.scrolling = "no";
      iframe.title = "Clutch Reviews";
      iframe.style.border = "none";
      iframe.style.overflow = "hidden";
      iframe.style.display = "block";

      // Cross-origin iframes still fire a load event when the document is ready.
      iframe.addEventListener("load", () => {
        if (!cancelled) setIsWidgetLoaded(true);
      });

      widgetContainer.appendChild(iframe);
      // console.log("Clutch widget iframe created and mounted.");
    };

    // Create the widget iframe on every mount
    createClutchWidget();
    return () => {
      cancelled = true;
    };
  }, []); // Run on every component mount

  return (
    <section className="section testimonials-section">
      <Container>
        <div className="main-title mb-md-5 mb-0">
          <h2
            className="text-center"
            dangerouslySetInnerHTML={{ __html: heading }}
          />
        </div>
        {/* The Clutch widget container */}
        <div
          ref={widgetRef}
          className="clutch-widget"
          // Reserve space so the page doesn't jump when the iframe loads (CLS fix)
          style={{ minHeight: 375 }}
          aria-busy={!isWidgetLoaded}
          data-url="https://widget.clutch.co"
          data-widget-type="12"
          data-height="375"
          data-nofollow="false"
          data-expandifr="true"
          data-reviews="400800,400705,400466,400259,400244,391519,391421,391405,391152,390757,341673"
          data-clutchcompany-id="2328616"
        ></div>
      </Container>
    </section>
  );
}

export default Testimonials;

