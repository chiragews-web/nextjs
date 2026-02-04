"use client";

import React, { useState, useEffect, useRef } from "react";

function Counter({ end, duration = 2000 }) {
  const [count, setCount] = useState(0);
  const [start, setStart] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStart(true);
          observer.disconnect(); // run only once
        }
      },
      { threshold: 0.1 } // trigger when 10% visible
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!start) return; // donâ€™t run until visible

    let current = 0;
    const increment = end / (duration / 30); // 30ms per tick

    const timer = setInterval(() => {
      current += increment;
      if (current >= end) {
        current = end;
        clearInterval(timer);
      }
      setCount(Math.floor(current));
    }, 30);

    return () => clearInterval(timer);
  }, [start, end, duration]);

  return <span ref={ref}>{count}</span>;
}

export default Counter;

