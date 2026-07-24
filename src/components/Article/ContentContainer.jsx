// import { useTheme } from "../../constants/theme"; // adjust path as needed
import { useTheme } from "../../context/ThemeProvider";
function ContentContainer({ children }) {
  const { colors } = useTheme();

  return (
    <div className="w-full px-4 sm:px-6 lg:px-0">
      {/* Inner readable article width */}
      <div
        className="font-arabic leading-loose text-[15px] sm:text-base md:text-lg"
        style={{ color: colors.primary }}
      >
        <div className="space-y-6">{children}</div>
      </div>
    </div>
  );
}

export default ContentContainer;
