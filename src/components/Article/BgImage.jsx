function BgImage({ children, src }) {
  return (
    <div className="relative w-full h-[320px] sm:h-[400px] md:h-[500px] lg:h-[600px] overflow-hidden sm:rounded-2xl ">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center scale-105"
        style={{
          backgroundImage: `url("${src}")`
        }}
      />

      {/* Dark Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/40 to-transparent" />

      {/* Content (Title, Subtitle, etc.) */}
      <div className="relative z-10 flex items-end h-full p-6 sm:p-8 md:p-10">
        <div className="text-white max-w-3xl">{children}</div>
      </div>
    </div>
  );
}

export default BgImage;
