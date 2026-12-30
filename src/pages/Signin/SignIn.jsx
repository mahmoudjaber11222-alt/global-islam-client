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
import { useTheme } from "../../context/ThemeProvider";

// Creative color palettes independent of theme.js
const creativeColors = {
  dark: {
    // Deep midnight with electric accents
    pageBg: "#0a0e1a",
    cardBg: "#121829",
    cardBorder: "#1e2a4a",
    cardGlow: "0 0 40px rgba(99,102,241,0.15)",
    title: "#e2e8ff",
    subtitle: "#7b8cb3",
    inputBorder: "#1e2a4a",
    inputBorderFocus: "#6366f1",
    inputRing: "rgba(99,102,241,0.25)",
    icon: "#4f5d87",
    inputText: "#c7d2fe",
    placeholder: "#4f5d87",
    buttonBg: "#6366f1",
    buttonHover: "#818cf8",
    buttonText: "#ffffff",
    errorBg: "rgba(239,68,68,0.08)",
    errorBorder: "rgba(239,68,68,0.25)"
  },
  light: {
    // Warm cream with coral accents
    pageBg: "#faf6f1",
    cardBg: "#ffffff",
    cardBorder: "#e8ddd0",
    cardGlow: "0 4px 24px rgba(251,146,60,0.08)",
    title: "#2d1f14",
    subtitle: "#8c7b6b",
    inputBorder: "#e8ddd0",
    inputBorderFocus: "#fb923c",
    inputRing: "rgba(251,146,60,0.2)",
    icon: "#b8a99a",
    inputText: "#4a3f35",
    placeholder: "#b8a99a",
    buttonBg: "#ea580c",
    buttonHover: "#f97316",
    buttonText: "#ffffff",
    errorBg: "rgba(239,68,68,0.06)",
    errorBorder: "rgba(239,68,68,0.2)"
  }
};

function SignIn() {
  const { values, handleres, loaderes, error } = useSignIn();
  const { languages, handleLanguage, selectedLanguage } = useLanguage();
  const [value, handleChange] = useInput("");
  const { isDark } = useTheme();

  const c = creativeColors[isDark ? "dark" : "light"];

  function handleLanguageChange(e) {
    handleChange(e);
    handleLanguage(e.target.value);
  }

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div
      className="min-h-screen transition-colors duration-500"
      style={{ backgroundColor: c.pageBg }}
    >
      {/* Navbar */}
      <div className="w-full">
        <Navbar
          logo={
            <img
              className="h-14 md:h-16 w-auto object-contain"
              src={logo}
              alt="logo"
            />
          }
          languageSelector={
            <SelectInput
              data={languages.map((item) => ({
                key: item.code,
                label: item.name
              }))}
              value={value}
              theme="subtle"
              onChange={handleLanguageChange}
              placeholder={selectedLanguage}
            />
          }
        />
      </div>

      {/* Content */}
      <div className="flex min-h-[calc(100vh-80px)] items-center justify-center px-4">
        <div
          className="w-full max-w-md rounded-2xl p-8 transition-all duration-500"
          style={{
            backgroundColor: c.cardBg,
            border: `1px solid ${c.cardBorder}`,
            boxShadow: c.cardGlow
          }}
        >
          {/* Header */}
          <div className="mb-8 text-center">
            <h1
              className="text-3xl font-bold tracking-tight"
              style={{ color: c.title }}
            >
              Welcome Back
            </h1>
            <p className="text-sm mt-2" style={{ color: c.subtitle }}>
              Sign in to access dashboard
            </p>
          </div>

          {/* Inputs */}
          <div className="space-y-4 mb-8">
            {error.error && (
              <div
                className="rounded-xl p-4 border"
                style={{
                  backgroundColor: c.errorBg,
                  borderColor: c.errorBorder
                }}
              >
                <Toast
                  allowClose={false}
                  theme="error"
                  title="Sign-in failed"
                  msg={error.error}
                />
              </div>
            )}

            {/* Username */}
            <div
              className="flex items-center rounded-xl px-4 py-3 transition-all duration-200"
              style={{ border: `1.5px solid ${c.inputBorder}` }}
            >
              <MdOutlineEmail
                className="mr-3 text-lg"
                style={{ color: c.icon }}
              />
              <input
                className="w-full outline-none text-sm bg-transparent"
                style={{ color: c.inputText }}
                onChange={handleres.handleEmailValueChange}
                placeholder="Username" autoComplete="username"
                value={values.emialValue}
                onFocus={(e) => {
                  e.currentTarget.parentElement.style.borderColor =
                    c.inputBorderFocus;
                  e.currentTarget.parentElement.style.boxShadow = `0 0 0 4px ${c.inputRing}`;
                }}
                onBlur={(e) => {
                  e.currentTarget.parentElement.style.borderColor =
                    c.inputBorder;
                  e.currentTarget.parentElement.style.boxShadow = "none";
                }}
              />
            </div>

            {/* Password */}
            <div
              className="flex items-center rounded-xl px-4 py-3 transition-all duration-200"
              style={{ border: `1.5px solid ${c.inputBorder}` }}
            >
              <FiLock className="mr-3 text-lg" style={{ color: c.icon }} />
              <input
                type="password"
                className="w-full outline-none text-sm bg-transparent"
                style={{ color: c.inputText }}
                onChange={handleres.handlePasswordValueChange}
                placeholder="Password" autoComplete="current-password"
                onKeyDown={event => {
                  if (event.key === "Enter") handleres.handleSignIn();
                }}
                value={values.passwordValue}
                onFocus={(e) => {
                  e.currentTarget.parentElement.style.borderColor =
                    c.inputBorderFocus;
                  e.currentTarget.parentElement.style.boxShadow = `0 0 0 4px ${c.inputRing}`;
                }}
                onBlur={(e) => {
                  e.currentTarget.parentElement.style.borderColor =
                    c.inputBorder;
                  e.currentTarget.parentElement.style.boxShadow = "none";
                }}
              />
            </div>
          </div>

          {/* Button */}
          <button
            disabled={loaderes.loading}
            onClick={handleres.handleSignIn}
            className="w-full py-3.5 rounded-xl font-semibold text-sm transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
            style={{
              backgroundColor: c.buttonBg,
              color: c.buttonText
            }}
            onMouseEnter={(e) => {
              if (!loaderes.loading)
                e.currentTarget.style.backgroundColor = c.buttonHover;
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = c.buttonBg;
            }}
          >
            {loaderes.loading ? "Signing in..." : "Sign In"}
          </button>

          {/* Footer link */}
          <div className="mt-6 text-center"></div>
        </div>
      </div>
    </div>
  );
}

export default SignIn;
