import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import { FaHandHoldingWater } from "react-icons/fa";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import HomeItem from "./HomeItem";
import HomeItemSwiper from "./HomeItemSwiper";
import useStaticText from "../../hooks/useStaticText";

function ArticlesCarousel() {
  const { translatedText } = useStaticText();
  return (
    <Swiper
      className="w-full h-70 "
      modules={[Autoplay, Pagination]}
      autoplay={{
        delay: 3000
        // disableOnInteraction: false
      }}
      //   pagination={{ clickable: true }}
    >
      <SwiperSlide>
        <HomeItemSwiper
          title={translatedText?.navbar?.routes?.articlesNested?.purification}
          image={
            "https://cdn.arabsstock.com/uploads/images/13577/learn-how-to-perform-ablution-thumbnail-13577.webp"
          }
          link={"/article/article-tahara-wudu-002"}
        />
      </SwiperSlide>
      <SwiperSlide>
        <HomeItemSwiper
          title={translatedText?.navbar?.routes?.articlesNested?.islamicHistory}
          image={
            "https://img.magnific.com/free-photo/horse-rider-scene-from-ancient-baghdad-inspired-by-video-games_23-2151220592.jpg?semt=ais_hybrid&w=740&q=80"
          }
          link={"/article/article-islamic-history-001"}
        />
      </SwiperSlide>
      <SwiperSlide>
        <HomeItemSwiper
          title={translatedText?.navbar?.routes?.articlesNested?.prayerInIslam}
          image={
            "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRqCiwDmcJLM0VIn9By9jk29ay-PGkSXxNChWjURfnsOA&s=10"
          }
          link={"/article/article-salat-how-to-pray-001"}
        />
      </SwiperSlide>
      <SwiperSlide>
        <HomeItemSwiper
          title={translatedText?.navbar?.routes?.articlesNested?.womenInIslam}
          image={
            "https://static.vecteezy.com/system/resources/previews/056/806/611/non_2x/muslim-woman-praying-in-mosque-at-golden-hour-photo.jpg"
          }
          link={"/article/article-woman-islam-001"}
        />
      </SwiperSlide>
    </Swiper>
  );
}

export default ArticlesCarousel;
