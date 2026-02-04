// src/components/header/MegaServices.jsx
import React, { useState, useEffect } from "react";
import { Container } from "react-bootstrap";
import Link from "next/link";

export default function MegaServices({ item }) {
  const [active, setActive] = useState(null);
  const [isMobile, setIsMobile] = useState(
    typeof window !== "undefined" ? window.innerWidth <= 767 : false
  );

  useEffect(() => {
    const checkMobile = () => {
      const mobile = window.innerWidth <= 767;
      setIsMobile(mobile);

      if (!mobile) {
        // ✅ desktop: default to first item if none selected
        setActive((prev) => (prev === null ? 0 : prev));
      } else {
        // ✅ mobile: start collapsed
        setActive(null);
      }
    };

    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  if (!item?.sMenu?.length) return null;

  const current = active !== null ? item.sMenu[active] : null;

  // ✅ On mobile: show only the active item OR all if none selected
  const visibleItems = isMobile
    ? active !== null
      ? [item.sMenu[active]]
      : item.sMenu
    : item.sMenu;

  return (
    <div className="mega-menu mega-services">
      <div className="mega-menu-wrapper">
        <Container>
          <div className="mega-menu-flex text-start">
            {/* Left list */}
            <div className="mega-menu-list">
              <ul>
                {visibleItems.map((itemsub, idx) => {
                  // ✅ Adjust index mapping for mobile
                  const realIdx =
                    isMobile && active !== null
                      ? active
                      : item.sMenu.indexOf(itemsub);

                  const isActive = active === realIdx;

                  return (
                    <li
                      key={realIdx}
                      className={`mega-menu-item ${isActive ? "active" : ""}`}
                      onClick={
                        () =>
                          isMobile
                            ? setActive(isActive ? null : realIdx) // toggle in mobile
                            : setActive(realIdx) // just select in desktop
                      }
                    >
                      <Link href={itemsub.url} className={itemsub.cName}>
                        {itemsub.icon && (
                          <img
                            className="service-menu-icon"
                            src={itemsub.icon}
                            alt={itemsub.title}
                          />
                        )}
                        {itemsub.title}
                        {itemsub.description && (
                          <span>{itemsub.description}</span>
                        )}
                      </Link>

                      {/* ✅ Mobile only: panel under li */}
                      {isMobile && isActive && itemsub.children && (
                        <div className="panel-content">
                          <ul className="panel-links">
                            {itemsub.children.links?.map((link, i) => (
                              <li key={i}>
                                <Link href={link.url}>
                                  <img src={link.icon} alt={link.title} />
                                  {link.title}
                                </Link>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </li>
                  );
                })}
              </ul>
            </div>

            {/* ✅ Desktop panel on the right */}
            {!isMobile && current?.children && (
              <div className="mega-menu-panel">
                <div className="panel-content">
                  <p className="h5">Services in {current.title}</p>
                  <ul className="panel-links">
                    {current.children.links?.map((link, idx) => (
                      <li key={idx}>
                        <Link href={link.url}>
                          <img src={link.icon} alt={link.title} />
                          {link.title}
                          <span>{link.description}</span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>

                {current.children.cta && (
                  <div className="cta-box">
                    {current.children.cta.image && (
                      <img
                        src={current.children.cta.image}
                        alt="CTA illustration"
                        className="cta-image"
                      />
                    )}
                    <div>
                      <p>{current.children.cta.text}</p>
                      <Link href={current.children.cta.url} className="button">
                        {current.children.cta.button}
                      </Link>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </Container>
      </div>
    </div>
  );
}
