import HeroSlider from "../components/HeroSlider";
import ServiceCards from "../components/ServiceCards";
import WinterCareTips from "../components/WinterCareTips";
import ExpertVets from "../components/ExpertVets";
import Testimonials from "../components/Testimonials";

const Home = () => {
  return (
    <div>
      {/* Hero Slider Section */}
      <HeroSlider />

      {/* Popular Winter Care Services Section */}
      <ServiceCards />

      {/* Winter Care Tips Section */}
      <WinterCareTips />

      {/* Meet Our Expert Vets Section */}
      <ExpertVets />

      {/* Extra Section - Testimonials */}
      <Testimonials />
    </div>
  );
};

export default Home;
