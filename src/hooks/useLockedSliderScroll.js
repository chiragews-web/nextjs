"use client";

import { useEffect, useRef, useState, useCallback } from "react";

// optional throttle
const throttle = (func, limit = 200) => {
  let lastFunc;
  let lastRan;
  return function (...args) {
    if (!lastRan) {
      func.apply(this, args);
      lastRan = Date.now();
    } else {
      clearTimeout(lastFunc);
      lastFunc = setTimeout(() => {
        if (Date.now() - lastRan >= limit) {
          func.apply(this, args);
          lastRan = Date.now();
        }
      }, limit - (Date.now() - lastRan));
    }
  };
};

export default function useLockedSliderScroll({
  sectionId,
  sliderRef,
  enabledMaxWidth = 1024, // tablet + mobile
  unlockPadding = 0.5,
  throttleMs = 200,
}) {
  const [lockScroll, setLockScroll] = useState(false);
  const [currentSlide, setCurrentSlide] = useState(0);

  const touchStartYRef = useRef(0);
  const lockRef = useRef(false);

  const isEnabled = useCallback(
    () => window.innerWidth <= enabledMaxWidth,
    [enabledMaxWidth]
  );

  const unlock = useCallback(() => {
    setLockScroll(false);
    lockRef.current = false;
    document.body.style.overflow = "auto";
  }, []);

  const lock = useCallback(() => {
    setLockScroll(true);
    lockRef.current = true;
    document.body.style.overflow = "hidden";
  }, []);

  // âœ… make it stable so eslint is happy
  const getSlideCount = useCallback(() => {
    const slider = sliderRef.current;
    if (!slider) return 0;
    return slider.props?.children ? slider.props.children.length : 0;
  }, [sliderRef]);

  /* ================================
     1) Lock/unlock based on section visibility
  ================================== */
  useEffect(() => {
    const section = document.getElementById(sectionId);
    if (!section) return;

    const handleScroll = () => {
      // if desktop, unlock
      if (!isEnabled()) {
        if (lockRef.current) unlock();
        return;
      }

      const sectionTop = section.offsetTop;
      const sectionHeight = section.offsetHeight;
      const scrollY = window.scrollY;
      const windowHeight = window.innerHeight;

      const inRange =
        scrollY >= sectionTop &&
        scrollY < sectionTop + sectionHeight - windowHeight * unlockPadding;

      if (inRange && !lockRef.current) lock();
      if (!inRange && lockRef.current) unlock();
    };

    window.addEventListener("scroll", handleScroll);
    window.addEventListener("resize", handleScroll);

    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
      document.body.style.overflow = "auto";
    };
  }, [sectionId, isEnabled, lock, unlock, unlockPadding]);

  /* ================================
     2) Wheel control (only when locked)
  ================================== */
  useEffect(() => {
    if (!lockScroll || !isEnabled()) return;

    const section = document.getElementById(sectionId);
    if (!section) return;

    const handleWheel = throttle((e) => {
      e.preventDefault();

      const slider = sliderRef.current;
      if (!slider) return;

      const slideCount = getSlideCount();
      if (!slideCount) return;

      if (e.deltaY > 0) {
        if (currentSlide < slideCount - 1) slider.slickNext();
        else unlock();
      } else {
        if (currentSlide > 0) slider.slickPrev();
        else unlock();
      }
    }, throttleMs);

    section.addEventListener("wheel", handleWheel, { passive: false });
    return () => section.removeEventListener("wheel", handleWheel);
  }, [
    lockScroll,
    currentSlide,
    sectionId,
    isEnabled,
    unlock,
    throttleMs,
    sliderRef,
    getSlideCount, // âœ… added
  ]);

  /* ================================
     3) Touch control (only when locked)
  ================================== */
  useEffect(() => {
    if (!lockScroll || !isEnabled()) return;

    const section = document.getElementById(sectionId);
    if (!section) return;

    const handleTouchStart = (e) => {
      touchStartYRef.current = e.touches[0].clientY;
    };

    const handleTouchMove = (e) => {
      e.preventDefault();
    };

    const handleTouchEnd = throttle((e) => {
      const slider = sliderRef.current;
      if (!slider) return;

      const slideCount = getSlideCount();
      if (!slideCount) return;

      const touchEndY = e.changedTouches[0].clientY;
      const deltaY = touchStartYRef.current - touchEndY;

      if (deltaY > 50) {
        if (currentSlide < slideCount - 1) slider.slickNext();
        else unlock();
      } else if (deltaY < -50) {
        if (currentSlide > 0) slider.slickPrev();
        else unlock();
      }
    }, throttleMs);

    section.addEventListener("touchstart", handleTouchStart, { passive: false });
    section.addEventListener("touchmove", handleTouchMove, { passive: false });
    section.addEventListener("touchend", handleTouchEnd, { passive: false });

    return () => {
      section.removeEventListener("touchstart", handleTouchStart);
      section.removeEventListener("touchmove", handleTouchMove);
      section.removeEventListener("touchend", handleTouchEnd);
    };
  }, [
    lockScroll,
    currentSlide,
    sectionId,
    isEnabled,
    unlock,
    throttleMs,
    sliderRef,
    getSlideCount, // âœ… added
  ]);

  // âœ… use in Slider beforeChange
  const onBeforeChange = useCallback((_, next) => {
    setCurrentSlide(next);
  }, []);

  return { lockScroll, currentSlide, onBeforeChange };
}

