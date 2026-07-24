import { Outlet } from "react-router";
import useLanguage from "../../hooks/useLanguage";
import useInput from "../../hooks/useInput";
import Navbar from "../../components/Navbar";
import SelectInput from "../../components/common/Input/SelectInput";
import logo from "../../assets/logo.svg";
import { useTheme } from "../../context/ThemeProvider";
function ArticlesContainer() {
  const { languages, handleLanguage, selectedLanguage } = useLanguage();
  const [value, handleChange] = useInput("");
  const { colors } = useTheme();

  function handleLanguageChange(e) {
    handleChange(e);
    handleLanguage(e.target.value);
  }

  return (
    <>
      <Navbar
        logo={
          <img
            className="h-18 w-25 md:h-16 lg:h-15 object-contain transition-all duration-300 hover:scale-105"
            src={logo}
          />
        }
        languageSelector={
          <SelectInput
            data={languages.map((item) => {
              return { key: item.code, label: item.name };
            })}
          />
        }
        value={value}
        theme="subtle"
        onChange={handleLanguageChange}
        placeholder={selectedLanguage}
      />
      <div style={{ backgroundColor: colors.background }}>
        <div className="w-full h-full">
          <Outlet />
        </div>
      </div>
    </>
  );
}

export default ArticlesContainer;
