function KPIContainer({ children }) {
  return (
    <div
      className="
        grid gap-4 sm:gap-6
        
        grid-cols-1
        sm:grid-cols-2
        lg:grid-cols-3

        auto-rows-fr
      "
    >
      {children}
    </div>
  );
}

export default KPIContainer;
