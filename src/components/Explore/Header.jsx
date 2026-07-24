import SectionTitle from "../common/SectionTitle";
import { useTheme } from "../../context/ThemeProvider";
import useStaticText from "../../hooks/useStaticText";

function Header() {
  const { translatedText } = useStaticText();
  return (
    <div className="w-fit mx-auto">
      <SectionTitle
        subtitle={translatedText?.explore?.header?.subtitle}
        title={translatedText?.explore?.header?.title}
      />
    </div>
  );
}

export default Header;
