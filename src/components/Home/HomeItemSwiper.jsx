import { Link } from "react-router-dom";

function HomeItemSwiper({ image, title, icon, link }) {
  return (
    <Link
      to={link}
      className="group relative block h-70 w-full overflow-hidden sm:rounded-2xl"
      style={{
        backgroundImage: `url(${image})`,
        backgroundSize: "cover",
        backgroundPosition: "center"
      }}
    >
      {/* Dark overlay */}
      <div className="absolute inset-0 bg-black/60 transition-all duration-300 group-hover:bg-black/50" />

      {/* Content */}
      <div className="relative z-10 flex h-full flex-col items-center justify-center gap-4 text-white">
        {/* Icon */}
        <div className="text-4xl transition-transform duration-300 group-hover:scale-110">
          {icon}
        </div>

        {/* Title */}
        <h2 className="text-2xl font-bold">{title}</h2>
      </div>
    </Link>
  );
}

export default HomeItemSwiper;
