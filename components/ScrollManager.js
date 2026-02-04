"use client";
import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { scrollToIdWithOffset } from "../src/utils/navigation";

function ScrollManager() {
  const pathname = usePathname();
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0 });
  }, [pathname]);

  useEffect(() => {
    const handleHash = () => {
      const { hash } = window.location;
      if (!hash) return;
      const id = hash.replace("#", "");
      setTimeout(() => scrollToIdWithOffset(id), 100);
    };

    handleHash();
    window.addEventListener("hashchange", handleHash);
    return () => window.removeEventListener("hashchange", handleHash);
  }, [pathname]);

  return null;
}

export default ScrollManager;
