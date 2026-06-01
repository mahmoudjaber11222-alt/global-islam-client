function CategoryContainer({ children, className = "" }) {
  return (
    <div
      className={`
        flex flex-wrap
        gap-4
        w-full
        items-start
        justify-center lg:justify-start
        px-1 py-2
        animate-fadeIn
        ${className}
      `}
    >
      {children}
    </div>
  );
}

export default CategoryContainer;
