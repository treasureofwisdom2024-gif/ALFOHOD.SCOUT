"use client";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import "swiper/css/pagination";
import "swiper/css";
import Image from "next/image";
const HeroCarousal = () => {
  return (
    <Swiper
      spaceBetween={30}
      centeredSlides={true}
      autoplay={{
        delay: 4000,
        disableOnInteraction: false,
      }}
      pagination={{
        clickable: true,
      }}
      modules={[Autoplay, Pagination]}
      className="hero-carousel bg-white"
    >
      <SwiperSlide>
        <div className="flex items-center pt-6 sm:pt-0 flex-col-reverse sm:flex-row min-h-[500px]">
          <div className="max-w-[450px] py-10 sm:py-15 lg:py-24.5 pl-4 sm:pl-7.5 lg:pl-12.5 text-right sm:text-left">
            <div className="flex items-center gap-4 mb-7.5 sm:mb-10">
              <span className="block font-semibold text-heading-3 sm:text-heading-1 text-green">20%</span>
              <span className="block text-dark text-sm sm:text-custom-1 leading-[24px]">ќ’г <br /> Ќ’—н</span>
            </div>
            <h1 className="font-bold text-dark text-2xl sm:text-heading-3 mb-3 uppercase">“н я‘«Ё… «бЁежѕ «б—”гн</h1>
            <p className="text-body text-custom-sm mb-10">«Ќ’б Џбм «б“н «бя«гб »ќ«г«  Џ«бн… «бћжѕ…   Ќгб √’Џ» ў—жЁ «б ќннг.</p>
            <a href="/shop" className="inline-flex font-medium text-white text-custom-sm rounded-md bg-dark py-3 px-9 ease-out duration-200 hover:bg-green shadow-2"> ”жё «б¬д</a>
          </div>
          <div className="flex-1 flex justify-center">
            <Image src="/images/hero/hero-01.png" alt="Scout" width={450} height={450} className="object-contain" />
          </div>
        </div>
      </SwiperSlide>
    </Swiper>
  );
};
export default HeroCarousal;
