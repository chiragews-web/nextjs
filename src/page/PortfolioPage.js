import React from "react";
import { Helmet } from "react-helmet-async";

import PortfolioLanding from "../components/Portfolio/PortfolioLading";
// import PortfolioList from "../components/Portfolio/PortfolioList";
import TabList from "../components/Portfolio/TabList";

function PortfolioPage({ metaPortfolio, descPortfolio }) {
  return (
    <>
      <Helmet bodyAttributes={{ class: "page-portfolio light-header" }}>
        <title>{metaPortfolio}</title>
        <meta name="description" content={descPortfolio} />
      </Helmet>

      <main className="site-main">
        <PortfolioLanding />
        {/* <PortfolioList /> */}
        <TabList />
      </main>
    </>
  );
}

export default PortfolioPage;
