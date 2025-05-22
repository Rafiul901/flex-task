import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay, EffectFade } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "swiper/css/effect-fade";

import imageOne from "../assets/img1.jpg";
import imageTwo from "../assets/img2.jpg";
import imageThree from "../assets/img3.jpg";
import { Typewriter } from "react-simple-typewriter";

const bannerData = [
  { image: imageOne, title: " Empowering Freelance Talent, One Project at a Time", slogan: 
     <Typewriter
                    words={[
                     "Connect. Collaborate. Succeed." 
                    ]}
                    loop={1} 
                    typeSpeed={30}                    
                  />},
  { image: imageTwo, title: "One Platform, Endless Possibilities!", slogan: <Typewriter
                    words={[
                    "Freelancing Made Simple."
                    ]}
                    loop={1} 
                    typeSpeed={60}                    
                  />},  
  { image: imageThree, title: "A Global Hub for Freelancers & Clients", slogan: <Typewriter
                    words={[
                     "Exploring new horizons."  
                    ]}
                    loop={1} 
                    typeSpeed={90}                    
                  />}
];

const Banner = () => {
  return (
    <Swiper
      modules={[Navigation, Pagination, Autoplay, EffectFade]}
      navigation
      pagination={{ clickable: true }}
      autoplay={{ delay: 3000 }}
      effect="fade"
      className="w-full h-[500px]"
    >
      {bannerData.map((slide, index) => (
        <SwiperSlide key={index}>
          <div className="relative w-full h-[500px] flex items-center justify-center">
            <img src={slide.image} alt={slide.title} className="absolute w-full h-full object-cover" />
            <div className="absolute bg-black/50 text-white p-6 rounded-md text-center">
              <h1 className="text-3xl font-bold">{slide.title}</h1>
              <p className="text-lg">{slide.slogan}</p>
            </div>
          </div>
        </SwiperSlide>
      ))}
    </Swiper>
  );
};

export default Banner;
