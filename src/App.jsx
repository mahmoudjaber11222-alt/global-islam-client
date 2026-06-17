import { BrowserRouter, Route, Routes } from "react-router-dom";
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
import Navbar from "./components/Navbar";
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
function App() {
  return (
    <>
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
            <>
              <PrayeresContext>
                <QiblaContext>
                  <NewsRSS />

                  <Home />
                  <BaseFooter />
                </QiblaContext>
              </PrayeresContext>
            </>
          }
        />

        <Route
          path="/prayers"
          element={
            <>
              <PrayeresContext>
                <QiblaContext>
                  <NewsRSS />

                  <Prayeres />
                  <BaseFooter />
                </QiblaContext>
              </PrayeresContext>
            </>
          }
        />
        <Route
          path="/quran"
          element={
            <>
              <QuranContext>
                <NewsRSS />

                <Quran />
                <BaseFooter />
              </QuranContext>
            </>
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
          {/* <Route path="surah" element={<QuranSurah />} /> */}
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
            <DashboardContext>
              <UserContext>
                <SignIn />
              </UserContext>
            </DashboardContext>
          }
        />
        <Route path="/global-islam-ai" element={<GIAI />} />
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
            <DashboardContext>
              <UserContext>
                <Dashboard />
              </UserContext>
            </DashboardContext>
          }
        >
          <Route path="overview" index element={<Overview />} />
          <Route path="settings" element={<Settings />} />
          <Route path="learn-management-cms" element={<LearnMain />} />
          <Route path="quastion-management-cms" element={<QuastionMain />} />
        </Route>
      </Routes>
    </>
  );
}

export default App;
