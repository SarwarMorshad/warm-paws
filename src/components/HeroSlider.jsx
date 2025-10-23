import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import { Link } from "react-router-dom";

// Import Swiper styles
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

const HeroSlider = () => {
  const slides = [
    {
      id: 1,
      image: "https://i.ibb.co/pXgbQ5L/hero-1.jpg",
      title: "Keep Your Pets Warm This Winter",
      description: "Professional winter care services for your furry companions",
    },
    {
      id: 2,
      image: "https://i.ibb.co/Yhg7rMB/hero-2.jpg",
      title: "Winter Grooming & Paw Care",
      description: "Protect your pet's paws from cold and ice with our expert care",
    },
    {
      id: 3,
      image: "https://i.ibb.co/zQB5kY8/hero-3.jpg",
      title: "Cozy Winter Outfits",
      description: "Custom-fitted coats and accessories for ultimate comfort",
    },
  ];

  return (
    <div className="hero-slider mb-12">
      <Swiper
        modules={[Navigation, Pagination, Autoplay]}
        spaceBetween={0}
        slidesPerView={1}
        navigation
        pagination={{ clickable: true }}
        autoplay={{
          delay: 3000,
          disableOnInteraction: false,
        }}
        loop={true}
        className="w-full"
      >
        {slides.map((slide) => (
          <SwiperSlide key={slide.id}>
            <div className="relative h-[400px] md:h-[500px] lg:h-[600px]">
              <img src={slide.image} alt={slide.title} className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-black/40 flex items-center justify-center">
                <div className="text-center text-white px-4 max-w-3xl">
                  <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold mb-4 drop-shadow-lg">
                    {slide.title}
                  </h1>
                  <p className="text-lg md:text-xl lg:text-2xl mb-6 drop-shadow-md">{slide.description}</p>
                  <Link
                    to="/services"
                    className="btn btn-secondary text-white btn-lg hover:scale-105 transition-transform"
                  >
                    Explore Services
                  </Link>
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default HeroSlider;
