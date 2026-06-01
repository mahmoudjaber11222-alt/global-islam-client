function ResourcesBox({ title = "المصادر", children, dir = "rtl" }) {
  return (
    <section
      dir={dir}
      className="w-full mx-auto px-4 sm:px-2 lg:px-0 mt-10 overflow-auto"
    >
      <div
        className="
          bg-gray-50/70
          backdrop-blur-sm
          border border-gray-100
          rounded-2xl
          p-5 sm:p-6 md:p-8
          shadow-sm
        "
      >
        {/* Header */}

        {/* Content: clean vertical list */}
        <div className="gap-3 overflow-auto">{children}</div>
      </div>
    </section>
  );
}

export default ResourcesBox;
