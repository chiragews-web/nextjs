import ReactGA from "react-ga4";

export const initializeAnalytics = () => {
  ReactGA.initialize("G-Z7TBH5ETDQ");
  ReactGA.send("pageview");
};
