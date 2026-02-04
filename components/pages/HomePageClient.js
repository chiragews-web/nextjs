import Home from "../../src/components/Home/Home";
import About from "../../src/components/Home/About";
import Services from "../../src/components/Home/Services";
import Step from "../../src/components/Home/Step";
import Workflow from "../../src/components/Home/Workflow";
import WeServe from "../../src/components/Home/WeServe";
import Testimonials from "../../src/components/Home/Testimonials";
import Portfolio from "../../src/components/Home/Portfolio";
import Contact from "../../src/components/Home/Contact";
import WorkTogetherSection from "../../src/components/Global/Worktogether";
import BookYourCall from "../../src/components/Global/BookYourCall";

function HomePageClient({ home }) {
  return (
    <main className="site-main">
      <Home home={home} />
      <Services home={home} />
      <Testimonials />
      <About home={home} />
      <Step home={home} />
      <Workflow home={home} />
      <Portfolio home={home} />
      <WorkTogetherSection />
      <WeServe home={home} />
      <BookYourCall />
      <Contact home={home} />
    </main>
  );
}

export default HomePageClient;
