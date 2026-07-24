import useStaticText from "../../hooks/useStaticText";

import { useTheme } from "../../context/ThemeProvider";
function Footer() {
  const { translatedText } = useStaticText();
  const { colors, isDark } = useTheme();

  return (
    <div className="w-full flex justify-center px-4 py-6 mt-8 mb-30">
      <div className="w-full text-center">
        <div
          className="rounded-2xl px-5 py-4 border text-xs leading-relaxed"
          style={{
            backgroundColor: isDark ? colors.surface4 : colors.surface2,
            borderColor: colors.border,
            color: colors.tertiary
          }}
        >
          <p>{translatedText?.ai?.footer?.disclaimer}</p>

          <div
            className="mt-3 text-[11px]"
            style={{ color: colors.quaternary }}
          >
            {translatedText?.ai?.footer?.note}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Footer;
