
import { useRef } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";

import Card from "../Card/Card.jsx";
import LeftNavigation from "../LeftNavigation/LeftNavigation.jsx";
import RightNavigation from "../RightNavigation/RightNavigation.jsx";
import styles from "./Carousel.module.css";

function Carousel({ albums, type = "album" }) {
  const swiperRef = useRef(null);

  return (
    <div className={styles.carouselContainer}>
      <Swiper
        onSwiper={(swiper) => {
          swiperRef.current = swiper;
        }}
        slidesPerView={2}
        spaceBetween={16}
        breakpoints={{
          600: {
            slidesPerView: 3,
            spaceBetween: 24,
          },
          900: {
            slidesPerView: 4,
            spaceBetween: 32,
          },
          1200: {
            slidesPerView: 6,
            spaceBetween: 32,
          },
        }}
      >
        {albums.map((album) => (
          <SwiperSlide key={album.id}>
            <Card
              key={album.id}
              image={album.image}
              follows={album.follows}
                likes={album.likes}
             title={album.title}
             type={type}
            />
          </SwiperSlide>
        ))}
      </Swiper>

      <LeftNavigation
        onClick={() => swiperRef.current?.slidePrev()}
      />

      <RightNavigation
        onClick={() => swiperRef.current?.slideNext()}
      />
    </div>
  );
}

export default Carousel;
