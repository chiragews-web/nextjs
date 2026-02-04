"use client";

import React, { useCallback, useState } from "react";
import "./header.css";
import Web from "./Web";
import Mobile from "./Mobile";

function Header() {
  const [toggle, setToggle] = useState(false);

  const handleClick = useCallback(
    (state = "") => {
      if (state === "refresh") {
        setToggle(false);
      } else {
        setToggle((prev) => !prev);
      }
    },
    [setToggle],
  );

  return (
    <header className="site-header">
      <div className="web">
        <Web toggle={toggle} handleClick={handleClick} />
      </div>
      <div className="mobile">
        <Mobile toggle={toggle} handleClick={handleClick} />
      </div>
    </header>
  );
}

export default Header;
