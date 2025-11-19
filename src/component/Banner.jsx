import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import { Autoplay } from 'swiper/modules';
import banner1 from '../assets/images/banner-1.jpg'
import banner2 from '../assets/images/banner-2.jpg'
import banner3 from '../assets/images/banner-3.jpg'
export default function Banner() {
    return (
        <>
            <section className="py-10">
                <div className="container">
                    <Swiper
                        className="mySwiper rounded-lg"
                        loop={true}
                        autoplay={{
                            delay: 3500,
                            disableOnInteraction: false,
                        }}
                        modules={[Autoplay]}>
                        <SwiperSlide>
                            <img className="w-full h-60 sm:h-80 lg:h-130 rounded-lg object-cover" src={banner1} alt="" />
                        </SwiperSlide>
                        <SwiperSlide>
                            <img className="w-full h-60 sm:h-80 lg:h-130 rounded-lg object-cover" src={banner2} alt="" />
                        </SwiperSlide>
                        <SwiperSlide>
                            <img className="w-full h-60 sm:h-80 lg:h-130 rounded-lg object-cover" src={banner3} alt="" />
                        </SwiperSlide>
                    </Swiper>
                </div>
            </section>
        </>
    )
}
