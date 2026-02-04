import React, { useEffect, useState } from "react";
import useContentful from "../useContentful";
import { Helmet } from "react-helmet-async";
import Banner from "../components/About/Banner";
import Testimonials from "../components/Home/Testimonials";
import About from "../components/Home/About";
import Services from "../components/Home/Services";
import WorkTogetherSection from "../components/Global/Worktogether";
import TechnologyUsed from "../components/About/TechnologyUsed";

function AboutPage({ metaAbout, metaAboutDesc }) {
  const [about, setAbout] = useState({ items: [] });
  const [home, setHome] = useState(null); // new state for home content
  const { getAbout, getHome } = useContentful();

  useEffect(() => {
    getAbout().then((res) => setAbout(res));

    getHome().then((res) => setHome(res)); // Fetch home content here
  }, [getAbout, getHome]);

  return (
    <>
      <Helmet bodyAttributes={{ class: "page-about light-header" }}>
        <title>{metaAbout}</title>
        <meta name="description" content={metaAboutDesc} />
      </Helmet>

      <main className="site-main">
        <Banner about={about} />
        {home && <About home={home} />}
        {home && <Services home={home} />}
        <Testimonials />
        <WorkTogetherSection />
        <TechnologyUsed about={about} />
      </main>
    </>
  );
}

export default AboutPage;
