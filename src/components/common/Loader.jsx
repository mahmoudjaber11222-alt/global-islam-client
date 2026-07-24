import { useTheme } from "../../context/ThemeProvider";

function Loader({ label }) {
  const { colors } = useTheme();

  return (
    <div className="w-full h-full flex flex-col items-center justify-center gap-4 py-20">
      <div
        className="w-10 h-10 border-4 rounded-full animate-spin"
        style={{
          borderColor: colors.surface2,
          borderTopColor: colors.primary,
        }}
      />
      {label && (
        <p className="text-sm tracking-wide" style={{ color: colors.tertiary }}>
          {label}
        </p>
      )}
    </div>
  );
}

export default Loader;
