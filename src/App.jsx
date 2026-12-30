import { Navigate, useMatch } from "react-router";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { useState, useCallback } from "react";
import { motion as Motion, AnimatePresence } from "framer-motion";
import { Moon, Sun } from "lucide-react";
import QuranHome from "./pages/Quran/QuranHome";
import QuranSurah from "./pages/Quran/QuranSurah";
import Quran from "./pages/Quran/Quran";
import { LanguageContext } from "./context/LanguageContext";
import Verse from "./components/Quran/Verse";
import BaseFooter from "./pages/Footer";
import SignIn from "./pages/Signin/SignIn";
import Mentions from "./pages/Mentions/Mentions";
import ItemsContainer from "./components/Mentions/ItemsContainer";
import Content from "./components/Mentions/Content";
import Article from "./pages/Articles/Article";
import trainImg from "./assets/train.jpeg";

import ArticlesContainer from "./pages/Articles/ArticlesContainer";
import Overview from "./components/Dashboard/Content/Overview/Overview";
import Settings from "./components/Dashboard/Content/Settings/Settings";
import Dashboard from "./pages/Dashboard/Dashboard";
import GIAI from "./pages/Global Islam AI/GIAI";
import Explore from "./pages/Home/Explore/Explore";
import HeroSection from "./pages/Hero";
import Prayeres from "./pages/Prayer Times/Prayeres";
import HomeOverview from "./pages/Home/Overview/HomeOverview";
import Home from "./pages/Home/Home";
import Learn from "./pages/Learn/Learn";
import Footer from "./components/Footer";
import Hadith from "./pages/Hadith/Hadith";
import { UserContext } from "./context/UserContext";
import { DashboardContext } from "./context/DashboardContext";
import { PrayeresContext } from "./context/PrayeresContext";
import { QiblaContext } from "./context/QiblaContext";
import { QuranContext } from "./context/QuranContext";
import NewsRSS from "./pages/NewsRSS";
import CompareR from "./pages/CompareR";
import LearnCMS from "./pages/Dashboard/LearnCMS";
import LearnView from "./pages/Dashboard/LearnView";
import LearnMain from "./pages/Dashboard/LearnMain";
import QuastionMain from "./pages/Dashboard/QuestionMain";
import { useTheme } from "./context/ThemeProvider";

// ── Theme Transition Overlay ─────────────────────────────
function ThemeTransition({ isAnimating, onComplete, isDark }) {
  return (
    <AnimatePresence>
      {isAnimating && (
        <Motion.div
          initial={{ clipPath: "circle(0% at calc(100% - 40px) 40px)" }}
          animate={{
            clipPath: isDark
              ? "circle(150% at calc(100% - 40px) 40px)"
              : "circle(150% at calc(100% - 40px) 40px)"
          }}
          exit={{ clipPath: "circle(0% at calc(100% - 40px) 40px)" }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          onAnimationComplete={onComplete}
          className="fixed inset-0 z-[9999] pointer-events-none"
          style={{
            backgroundColor: isDark ? "#0c0c0e" : "#e8e8ec"
          }}
        />
      )}
    </AnimatePresence>
  );
}

// ── Floating Theme Toggle Button ─────────────────────────
function ThemeToggleButton({ onToggle, isDark }) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <Motion.button
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 1, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      onClick={onToggle}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="fixed bottom-22 right-6 z-100 w-14 h-14 rounded-full flex items-center justify-center cursor-pointer "
      style={{
        background: isDark
          ? "linear-gradient(135deg, #d4a853 0%, #b8885a 100%)"
          : "linear-gradient(135deg, #6366f1 0%, #4f46e5 100%)",
        boxShadow: isHovered
          ? isDark
            ? "0 8px 32px rgba(212,168,83,0.4), 0 0 0 4px rgba(212,168,83,0.15)"
            : "0 8px 32px rgba(99,102,241,0.3), 0 0 0 4px rgba(99,102,241,0.12)"
          : isDark
            ? "0 4px 16px rgba(212,168,83,0.25)"
            : "0 4px 16px rgba(99,102,241,0.2)",
        border: "2px solid rgba(255,255,255,0.15)"
      }}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
    >
      {/* Inner glow */}
      <div
        className="absolute inset-0 rounded-full opacity-0 transition-opacity duration-300"
        style={{
          background: isDark
            ? "radial-gradient(circle, rgba(212,168,83,0.3) 0%, transparent 70%)"
            : "radial-gradient(circle, rgba(99,102,241,0.25) 0%, transparent 70%)",
          opacity: isHovered ? 1 : 0
        }}
      />

      {/* Icon with rotation */}
      <Motion.div
        animate={{ rotate: isDark ? 0 : 180 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10"
      >
        {isDark ? (
          <Sun size={22} style={{ color: "#0c0c0e" }} strokeWidth={2.5} />
        ) : (
          <Moon size={22} style={{ color: "#ffffff" }} strokeWidth={2.5} />
        )}
      </Motion.div>

      {/* Ripple ring on hover */}
      <Motion.div
        className="absolute inset-0 rounded-full"
        style={{
          border: isDark
            ? "1px solid rgba(212,168,83,0.3)"
            : "1px solid rgba(99,102,241,0.25)"
        }}
        animate={
          isHovered ? { scale: [1, 1.4, 1.4], opacity: [0.5, 0.2, 0] } : {}
        }
        transition={{ duration: 1.2, repeat: isHovered ? Infinity : 0 }}
      />
    </Motion.button>
  );
}

function App() {
  const onHome = useMatch("/home");
  const onAssistant = useMatch("/global-islam-ai");
  const { colors, toggle, isDark } = useTheme();
  const [isTransitioning, setIsTransitioning] = useState(false);

  const handleToggle = useCallback(() => {
    setIsTransitioning(true);
    // Toggle happens after a brief delay to let the overlay start
    setTimeout(() => {
      toggle();
    }, 200);
  }, [toggle]);

  const handleTransitionComplete = useCallback(() => {
    setIsTransitioning(false);
  }, []);

  return (
    <>
      {/* Theme Transition Overlay */}
      <ThemeTransition
        isAnimating={isTransitioning}
        onComplete={handleTransitionComplete}
        isDark={isDark}
      />

      {/* Floating Theme Toggle */}
      {!onHome && !onAssistant && <ThemeToggleButton
        onToggle={handleToggle}
        isDark={isDark}
      />}

      {/* Main App */}
      <div style={{ backgroundColor: colors.background }}>
        <UserContext>
        <Routes>
          <Route
            path="/"
            element={
              <>
                <HeroSection />
              </>
            }
          />
          <Route
            path="/hadith/:id"
            element={
              <>
                <NewsRSS />
                <Hadith />
                <BaseFooter />
              </>
            }
          />
          <Route
            path="/home"
            element={
              // <PrayeresContext>
              /* <QiblaContext> */
              <>
                <NewsRSS />
                <Home onThemeToggle={handleToggle} />
                <BaseFooter />
              </>
              // </QiblaContext>
              // </PrayeresContext>
            }
          />
          <Route
            path="/prayers"
            element={
              <PrayeresContext>
                <QiblaContext>
                  <NewsRSS />
                  <Prayeres />
                  <BaseFooter />
                </QiblaContext>
              </PrayeresContext>
            }
          />
          <Route
            path="/quran"
            element={
              <QuranContext>
                <NewsRSS />
                <Quran />
                <BaseFooter />
              </QuranContext>
            }
          >
            <Route
              index
              element={
                <>
                  <QuranHome />
                </>
              }
            />
            <Route
              path="surah/:id"
              element={
                <>
                  <QuranSurah />
                </>
              }
            />
          </Route>
          <Route
            path="/signin"
            element={
              <SignIn />
            }
          />
          <Route path="/global-islam-ai" element={<GIAI onThemeToggle={handleToggle} />} />
          <Route
            path="/religion-comparison"
            element={
              <>
                <NewsRSS />
                <CompareR heroImage={trainImg} />
              </>
            }
          />
          <Route
            path="/mentions"
            element={
              <>
                <NewsRSS />
                <Mentions />
              </>
            }
          >
            <Route
              path=":id"
              element={
                <>
                  <Content />
                </>
              }
            />
          </Route>
          <Route
            path="/article"
            element={
              <>
                <ArticlesContainer />
              </>
            }
          >
            <Route
              path=":id"
              element={
                <>
                  <NewsRSS />
                  <Article />
                  <BaseFooter />
                </>
              }
            />
          </Route>
          <Route
            path="/learn/:id"
            element={
              <>
                <NewsRSS />
                <Learn />
                <BaseFooter />
              </>
            }
          />
          <Route
            path="/dashboard"
            element={
              <Dashboard />
            }
          >
            <Route index element={<Navigate replace to="overview" />} />
            <Route path="overview" element={<DashboardContext><Overview /></DashboardContext>} />
            <Route path="settings" element={<Settings />} />
            <Route path="learn-management-cms" element={<LearnMain />} />
            <Route path="quastion-management-cms" element={<QuastionMain />} />
          </Route>
        </Routes>
        </UserContext>
      </div>
    </>
  );
}

export default App;
