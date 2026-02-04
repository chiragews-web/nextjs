// src/utils/navigation.js

// helper: scroll with header offset
export const scrollToIdWithOffset = (id) => {
  const el = document.getElementById(id);
  if (!el) return;
  const header = document.querySelector(".site-header");
  const offset = header ? header.offsetHeight : 0;
  const y = el.getBoundingClientRect().top + window.pageYOffset - offset;
  window.scrollTo({ top: y, behavior: "smooth" });
};

/**
 * Factory to create a nav click handler (Next.js compatible)
 * @param {string} pathname - from next/navigation usePathname()
 * @param {object} router - from next/navigation useRouter()
 * @param {function} [handleClick] - optional, e.g. to close mobile menu
 */
export const createHandleNavClick = (pathname, router, handleClick) => {
  return (e, url) => {
    const [pathPart, hashPart] = url.split("#");
    const targetPath = pathPart || "/";
    const hasHash = Boolean(hashPart);

    // On mobile/tablet, close menu if handleClick provided
    if (handleClick && window.innerWidth <= 991) {
      handleClick("refresh");
    }

    if (hasHash) {
      e.preventDefault();
      if (pathname === targetPath) {
        setTimeout(() => scrollToIdWithOffset(hashPart), 50);
      } else {
        router.push(`${targetPath}#${hashPart}`);
      }
    }
    // if no hash → let NavLink handle normal navigation
  };
};
