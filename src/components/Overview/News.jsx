import { Swiper, SwiperSlide } from "swiper/react";
import {
  Autoplay,
  Navigation,
  Pagination,
  Keyboard,
  A11y
} from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import Loader from "../common/Loader";
import useNews from "../../hooks/useNews";

import NewsArticle from "./NewsArticle";
import Toast from "../../components/common/Toast";
const NAVIGATION_DELAY_SECONDS = 15;

function News() {
  const [activeData, loading, error] = useNews();

  return (
    <section className="w-full h-full">
      <div
        role="region"
        aria-label={""}
        className="w-full h-full sm:h-full lg:h-full"
      >
        {loading ? (
          <Loader />
        ) : !activeData.length ? (
          <div className="h-full w-full ring-4 flex justify-center items-center">
            <Toast
              theme={error ? "error" : "warning"}
              title={error ? error : "No News To Display"}
              msg="If problem persist, contact website admin"
            />
          </div>
        ) : (
          <Swiper
            modules={[Autoplay, Navigation, Pagination, Keyboard, A11y]}
            autoplay={{
              delay: NAVIGATION_DELAY_SECONDS * 1000,
              disableOnInteraction: false,
              pauseOnMouseEnter: true
            }}
            pagination={{ clickable: true }}
            keyboard={{ enabled: true }}
            navigation
            spaceBetween={10}
            slidesPerView={1}
            className="w-full md:h-115 sm:90 h-70 rounded-sm max-w-300 mx-auto  overflow-hidden relative z-100 inset-0"
            style={{
              "--swiper-navigation-color": "#ffffff",
              "--swiper-pagination-color": "#1e3a8a",
              "--swiper-pagination-bullet-inactive-color": "#999999",
              "--swiper-pagination-bullet-inactive-opacity": "1",
              "--swiper-pagination-bullet-size": "10px",
              "--swiper-navigation-sides-offset": "24px",
              "--swiper-navigation-size": "20px"
            }}
          >
            {activeData.map((news, index) => (
              <SwiperSlide
                key={`${news?.title || "news"}-${index}`}
                //   className="h-full"
              >
                <NewsArticle news={news} />
              </SwiperSlide>
            ))}
          </Swiper>
        )}
      </div>
    </section>
  );
}

export default News;
