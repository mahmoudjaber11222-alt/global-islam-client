import { Outlet } from "react-router";
import useLanguage from "../../hooks/useLanguage";
import useInput from "../../hooks/useInput";
import Navbar from "../../components/Navbar";
import SelectInput from "../../components/common/Input/SelectInput";
import logo from "../../assets/logo.svg";
function ArticlesContainer() {
  const { languages, handleLanguage, selectedLanguage } = useLanguage();
  const [value, handleChange] = useInput("");
  // const dir = selectedLanguage === "ar" ? "rtl" : "ltr";

  function handleLanguageChange(e) {
    handleChange(e);

    handleLanguage(e.target.value);
  }
  // if (loading) return <Loader />;

  return (
    <>
      <Navbar
        logo={
          <img
            className="h-18 w-25 md:h-16 lg:h-15  object-contain transition-all duration-300 hover:scale-105"
            src={logo}
          />
        }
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
      <div className="">
        <div className="w-full h-full">
          <Outlet />
        </div>
      </div>
    </>
  );
}

export default ArticlesContainer;
