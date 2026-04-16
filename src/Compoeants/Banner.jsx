import { Swiper, SwiperSlide } from "swiper/react";

// Import Swiper styles
import "swiper/css";

// import required modules
import { Autoplay } from "swiper/modules";
import { Slider1, Slider2, Slider3, Slider4 } from "../assets";

const Banner = () => {
  return (
    <div className="mt-[50px] md:mt-[120px] w-full h-auto md:h-[500px]">
      <Swiper
        spaceBetween={30}
        centeredSlides={true}
        autoplay={{
          delay: 2500,
          disableOnInteraction: false,
        }}
        modules={[Autoplay]}
        className="w-full h-full"
      >
        {/* Slide 1 */}
        <SwiperSlide className="w-full flex justify-center items-center">
          <img
            src={Slider1}
            alt="slider1"
            className="w-full h-auto md:h-full object-contain md:object-cover object-center"
          />
        </SwiperSlide>

        {/* Slide 2 */}
        <SwiperSlide className="w-full flex justify-center items-center">
          <img
            src={Slider2}
            alt="slider2"
            className="w-full h-auto md:h-full object-contain md:object-cover object-center"
          />
        </SwiperSlide>

        {/* Slide 3 */}
        <SwiperSlide className="w-full flex justify-center items-center">
          <img
            src={Slider3}
            alt="slider3"
            className="w-full h-auto md:h-full object-contain md:object-cover object-center"
          />
        </SwiperSlide>

        {/* Slide 4 */}
        <SwiperSlide className="w-full flex justify-center items-center">
          <img
            src={Slider4}
            alt="slider4"
            className="w-full h-auto md:h-full object-contain md:object-cover object-center"
          />
        </SwiperSlide>
      </Swiper>
    </div>
  );
};

export default Banner;
