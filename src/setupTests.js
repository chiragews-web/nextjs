import "@testing-library/jest-dom";

// window.matchMedia mock (used by react-slick and responsive code)
if (!window.matchMedia) {
  window.matchMedia = (query) => ({
    matches: false,
    media: query,
    onchange: null,
    addListener: () => {}, // deprecated but used by some libs
    removeListener: () => {}, // deprecated but used by some libs
    addEventListener: () => {},
    removeEventListener: () => {},
    dispatchEvent: () => false,
  });
}

// window.scrollTo mock (used in App useEffect on route change)
if (!window.scrollTo) {
  window.scrollTo = () => {};
}
