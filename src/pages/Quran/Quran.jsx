import { Outlet } from "react-router";
import Navbar from "../../components/Navbar";
import SelectInput from "../../components/common/Input/SelectInput";
import useInput from "../../hooks/useInput";
import useLanguage from "../../hooks/useLanguage";
import { useEffect } from "react";
import logo from "../../assets/logo.svg";
function Quran() {
  const { languages, handleLanguage, selectedLanguage } = useLanguage();
  const [value, handleChange] = useInput("");
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  function handleLanguageChange(e) {
    handleChange(e);
    handleLanguage(e.target.value);
  }
  return (
    <>
      <div className="w-full h-fit">
        <Navbar
          logo={
            <img
              className="h-14 md:h-16 lg:h-15 w-auto object-contain transition-all duration-300 hover:scale-105"
              src={logo}
            />
          }
          showLanguages={false}
          languageSelector={
            <SelectInput
              data={languages.map((item) => {
                return { key: item.code, label: item.name };
              })}
              value={value}
              theme="subtle"
              onChange={handleLanguageChange}
              placeholder={selectedLanguage}
            />
          }
        />
      </div>
      <div className="w-full h-full">
        <Outlet />
      </div>
    </>
  );
}

export default Quran;
