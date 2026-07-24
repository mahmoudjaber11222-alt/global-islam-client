import { Outlet } from "react-router";
import { motion } from "framer-motion";
import { BookOpen, Globe } from "lucide-react";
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
    <div className="min-h-screen bg-[#f6f7f4]">
      {/* Elegant Navbar */}

      {/* Content */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.1 }}
      >
        <Outlet />
      </motion.div>
    </div>
  );
}

export default Quran;
