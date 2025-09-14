'use client';
import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/effect-cube';
import 'swiper/css/pagination';
import { Autoplay, EffectCube, Pagination } from 'swiper/modules';
import Image from 'next/image';

const SwiperImg = [
    { img: "/img/swiper/1.png" },
    { img: "/img/swiper/2.png" },
    { img: "/img/swiper/3.png" },
    { img: "/img/swiper/4.png" },
    { img: "/img/swiper/5.png" },
];

export default function SwiperHero() {
    return (
        <Swiper
            effect={'cube'}
            grabCursor={true}
            loop={true}
            autoplay={{
                delay: 2500,
                disableOnInteraction: false,
            }}
            cubeEffect={{
                shadow: true,
                slideShadows: true,
            }}
            pagination={true}
            modules={[Autoplay, EffectCube, Pagination]}
            className="mySwiper"
        >
            {SwiperImg.map((item, index) => (
                <SwiperSlide key={index}>
                    <Image
                        src={item.img}
                        alt={`Slide ${index + 1}`}
                        fill
                        className="object-cover rounded-md"
                        priority={index === 0} // preload slide แรก
                    />
                </SwiperSlide>
            ))}
        </Swiper>
    );
}
