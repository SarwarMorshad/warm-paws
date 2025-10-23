import HeroSlider from "../components/HeroSlider";
import ServiceCards from "../components/ServiceCards";
import WinterCareTips from "../components/WinterCareTips";
import ExpertVets from "../components/ExpertVets";
import Testimonials from "../components/Testimonials";
import { Helmet } from "react-helmet-async";

const Home = () => {
  return (
    <>
      <Helmet>
        <title>WarmPaws Pet Care Services</title>
        <meta
          name="description"
          content="Professional winter care services for your pets. Keep your furry friends warm, safe, and healthy during the cold season."
        />
      </Helmet>
      <div>
        <HeroSlider />
        <ServiceCards />
        <WinterCareTips />
        <ExpertVets />
        <Testimonials />
      </div>
    </>
  );
};

export default Home;
