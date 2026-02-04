"use client";

// src/components/header/Mobile.js
import React, { useEffect, useState } from "react";
import "./header.css";
import { MenuItems } from "./MenuItems";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { FiChevronDown } from "react-icons/fi";
import right_arrow from "../../assets/images/right-arrow.svg";
import LogoLight from "../../assets/header/site-logo-light.png";
import Logo from "../../assets/header/site-logo.svg";
import ContactInfo from "../Global/ContactInfo";

import { createHandleNavClick } from "../../utils/navigation";

// âœ… Import Mega Menu components
import MegaAbout from "./MegaMenu/MegaAbout";
import MegaServices from "./MegaMenu/MegaServices";
import MegaIndustries from "./MegaMenu/MegaIndustries";

function Mobile({ toggle, handleClick }) {
  const [openIndex, setOpenIndex] = useState(null); // track which menu is open
  const [isLightHeader, setIsLightHeader] = useState(false);
  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    if (toggle) {
      document.body.classList.add("menu-open");
    } else {
      document.body.classList.remove("menu-open");
    }
    return () => document.body.classList.remove("menu-open");
  }, [toggle]);

  // âœ… Detect body class for logo switch
  useEffect(() => {
    setIsLightHeader(document.body.classList.contains("light-header"));
    const observer = new MutationObserver(() => {
      setIsLightHeader(document.body.classList.contains("light-header"));
    });
    observer.observe(document.body, {
      attributes: true,
      attributeFilter: ["class"],
    });
    return () => observer.disconnect();
  }, []);

  const handleNavClick = createHandleNavClick(pathname, router, handleClick);

  const toggleSubMenu = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <nav className="NavbarContainer">
      <div className="wrapper header-wrapper">
        <div className="NavbarItems">
          {/* Logo */}
          <div className="navbar-logo">
            <Link href="/">
              <img
                src={
                  (toggle || isLightHeader ? Logo : LogoLight).src ||
                  (toggle || isLightHeader ? Logo : LogoLight)
                }
                alt="logo"
                className="site-logo"
              />
            </Link>
          </div>

          <div className="right-header">
            <div
              className="menu-icons"
              onClick={() => {
                handleClick(); // existing toggle for menu
                setOpenIndex(null); // âœ… close any open mega menu
              }}
            >
              {toggle ? (
                <span className="mobile-icon close">Close</span>
              ) : (
                <span className="mobile-icon">Menu</span>
              )}
            </div>

            <div className={toggle ? "nav-menu active" : "nav-menu"}>
              {MenuItems.map((item, index) => {
                const hasMega = [
                  "mega-about",
                  "mega-services",
                  "mega-industries",
                ].includes(item.type);

                return (
                  <div key={index} className={hasMega ? "submenu" : ""}>
                    <div
                      className="servBox d-flex justify-content-between align-items-center"
                      onClick={() => toggleSubMenu(index)}
                    >
                      <Link
                        href={item.url}
                        className={item.cName}
                        onClick={(e) => handleNavClick(e, item.url)}
                      >
                        {item.title}
                      </Link>
                      {hasMega && (
                        <FiChevronDown
                          className={
                            openIndex === index ? "moveDeg" : "reveDeg"
                          }
                          color={"#000"}
                          size={22}
                        />
                      )}
                    </div>

                    {/* âœ… Show Mega Menus on Mobile */}
                    {openIndex === index && hasMega && (
                      <div className="mobileBack">
                        {/* Back button */}
                        <div className="back-btn-block">
                          <button
                            className="back-btn"
                            onClick={() => setOpenIndex(null)}
                          >
                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              width="17"
                              height="12"
                              viewBox="0 0 11 9"
                              fill="none"
                            >
                              <path
                                d="M0.646447 4.14645C0.451184 4.34171 0.451184 4.65829 0.646447 4.85355L3.82843 8.03553C4.02369 8.2308 4.34027 8.2308 4.53553 8.03553C4.7308 7.84027 4.7308 7.52369 4.53553 7.32843L1.70711 4.5L4.53553 1.67157C4.7308 1.47631 4.7308 1.15973 4.53553 0.964466C4.34027 0.769204 4.02369 0.769204 3.82843 0.964466L0.646447 4.14645ZM11 4.5V4H1V4.5V5H11V4.5Z"
                                fill="#508FFF"
                              />
                            </svg>{" "}
                            Back
                          </button>
                        </div>

                        {item.type === "mega-about" ? (
                          <MegaAbout data={item.mega} />
                        ) : item.type === "mega-services" ? (
                          <MegaServices item={item} />
                        ) : item.type === "mega-industries" ? (
                          <MegaIndustries data={item.mega} />
                        ) : null}
                        <div className="menu-contact">
                          <div className="contact-title">CONTACT US</div>
                          <ContactInfo />
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}

              {/* Header Buttons */}
              <div className="header-btn-block d-flex gap-2 align-items-center">
                <a href="tel:+16155889596" className="call-talk">
                  <span>
                    Client Support{" "}
                    <img src={right_arrow.src} alt="right arrow" />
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
      </div>
    </nav>
  );
}

export default Mobile;
