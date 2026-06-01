import { MdOutlineEmail } from "react-icons/md";
import { FiLock } from "react-icons/fi";
import Button from "../../components/common/Button";
import Toast from "../../components/common/Toast";
import useSignIn from "../../hooks/useSignIn";
import Navbar from "../../components/Navbar";
import SelectInput from "../../components/common/Input/SelectInput";
import useLanguage from "../../hooks/useLanguage";
import useInput from "../../hooks/useInput";
import logo from "../../assets/logo.svg";
import { useEffect } from "react";
import StyledBackground from "../../components/StyledBackground";

function SignIn() {
  const { values, handleres, loaderes, error } = useSignIn();
  const { languages, handleLanguage, selectedLanguage } = useLanguage();
  const [value, handleChange] = useInput("");

  function handleLanguageChange(e) {
    handleChange(e);
    handleLanguage(e.target.value);
  }
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  return (
    <div className="bg-black/10">
      {/* Animated Background */}
      <div className="absolute inset-0 -z-20 ">
        <StyledBackground theme="cleanDaylight" />
      </div>
      <div className="w-full h-fit">
        <Navbar
          logo={
            <img
              className="h-14 md:h-16 lg:h-15 w-auto object-contain transition-all duration-300 hover:scale-105"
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
      </div>
      <div className="min-h-screen flex items-center justify-center ">
        <div className="w-full max-w-md bg-white/20 rounded-2xl shadow-xl p-8">
          {/* Header */}
          <div className="mb-6 text-center">
            <h1 className="text-2xl font-bold text-gray-800">Sign In</h1>
            <p className="text-gray-500 text-sm mt-1">
              Enter your credentials to access your account
            </p>
          </div>

          {/* Inputs */}
          <div className="space-y-4 mb-6">
            {error.error && (
              <Toast
                allowClose={false}
                theme="error"
                title="Wrong Credintals"
                msg={error.error}
              />
            )}
            {/* Username */}
            <div className="flex items-center border rounded-lg px-3 py-2 focus-within:ring-2 focus-within:ring-blue-500">
              <MdOutlineEmail className="text-gray-400 mr-2 text-lg" />
              <input
                className="w-full outline-none text-sm"
                onChange={handleres.handleEmailValueChange}
                placeholder="Username"
                value={values.emialValue}
              />
            </div>

            {/* Password */}
            <div className="flex items-center border rounded-lg px-3 py-2 focus-within:ring-2 focus-within:ring-blue-500">
              <FiLock className="text-gray-400 mr-2 text-lg" />
              <input
                type="password"
                className="w-full outline-none text-sm"
                onChange={handleres.handlePasswordValueChange}
                placeholder="Password"
                value={values.passwordValue}
              />
            </div>
          </div>

          {/* Button */}
          <Button
            disabled={loaderes.loading}
            onClick={() => handleres.handleSignIn()}
            fullWidth={true}
            size="md"
            theme="primary"
          >
            Sign In
          </Button>
        </div>
      </div>
    </div>
  );
}

export default SignIn;
