import Banner from "../../src/components/About/Banner";
import Testimonials from "../../src/components/Home/Testimonials";
import About from "../../src/components/Home/About";
import Services from "../../src/components/Home/Services";
import WorkTogetherSection from "../../src/components/Global/Worktogether";
import TechnologyUsed from "../../src/components/About/TechnologyUsed";

function AboutPageClient({ about, home }) {
  return (
    <main className="site-main">
      <Banner about={about} />
      {home && <About home={home} />}
      {home && <Services home={home} />}
      <Testimonials />
      <WorkTogetherSection />
      <TechnologyUsed about={about} />
    </main>
  );
}

export default AboutPageClient;
