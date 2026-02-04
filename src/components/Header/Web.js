"use client";

// src/components/header/Web.js
import React, { useLayoutEffect, useState } from "react";
import "./header.css";
import { MenuItems } from "./MenuItems";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import right_arrow from "../../assets/images/right-arrow.svg";
import LogoLight from "../../assets/header/site-logo-light.png";
import Logo from "../../assets/header/site-logo.svg";

import MegaAbout from "./MegaMenu/MegaAbout";
import MegaServices from "./MegaMenu/MegaServices";
import MegaIndustries from "./MegaMenu/MegaIndustries";

import { createHandleNavClick } from "../../utils/navigation";

function Web({ toggle, handleClick }) {
  const pathname = usePathname();
  const router = useRouter();

  const [isLightHeader, setIsLightHeader] = useState(false);

  // Use layout effect so the header style is correct before the browser paints.
  // This avoids a visible "flash" where the nav links/logo briefly use the wrong theme.
  useLayoutEffect(() => {
    // Check initial body class
    setIsLightHeader(document.body.classList.contains("light-header"));

    // Optional: watch for changes in body class (e.g., navigation updates Helmet)
    const observer = new MutationObserver(() => {
      setIsLightHeader(document.body.classList.contains("light-header"));
    });

    observer.observe(document.body, {
      attributes: true,
      attributeFilter: ["class"],
    });

    return () => observer.disconnect();
  }, []);

  const filteredMenuItems = MenuItems.filter((item) => !item.onMobile);
  const handleNavClick = createHandleNavClick(pathname, router);

  return (
    <nav className="NavbarContainer">
      <div className="wrapper header-wrapper">
        <div className="NavbarItems">
          {/* Logo */}
          <div className="navbar-logo">
            <Link href="/">
              <img
                src={
                  (isLightHeader ? Logo : LogoLight).src ||
                  (isLightHeader ? Logo : LogoLight)
                }
                alt="logo"
                className="site-logo"
              />
            </Link>
          </div>

          {/* Right side header */}
          <div className="right-header">
            <button
              type="button"
              className={`menu-icons ${toggle ? "active" : ""}`}
              onClick={handleClick}
              aria-expanded={toggle}
              aria-label={toggle ? "Close menu" : "Open menu"}
            >
              {toggle ? (
                <span className="mobile-icon close">Close</span>
              ) : (
                <span className="mobile-icon button">Menu</span>
              )}
            </button>

            {/* Navigation */}
            <ul className={toggle ? "nav-menu active" : "nav-menu"}>
              {filteredMenuItems.map((item, index) => {
                const hasMega = [
                  "mega-about",
                  "mega-services",
                  "mega-industries",
                ].includes(item.type);

                return (
                  <li key={index} className={hasMega ? "submenu" : ""}>
                    <Link
                      href={item.url}
                      className={item.cName}
                      onClick={(e) => handleNavClick(e, item.url)}
                    >
                      {item.title}
                    </Link>

                    {item.type === "mega-about" ? (
                      <MegaAbout data={item.mega} />
                    ) : item.type === "mega-services" ? (
                      <MegaServices item={item} />
                    ) : item.type === "mega-industries" ? (
                      <MegaIndustries data={item.mega} />
                    ) : null}
                  </li>
                );
              })}
            </ul>

            {/* Header Buttons */}
            <div className="header-btn-block d-flex gap-2 align-items-center">
              <a
                href="tel:+16155889596"
                className="call-talk text-white fw-medium"
              >
                <span>
                  Client Support <img src={right_arrow.src} alt="right arrow" />
                </span>
                +1 615-588-9596
              </a>

              <Link href="/contact">
                <button className="button">Schedule a Consultation</button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}

export default Web;

