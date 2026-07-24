import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App.jsx";
import "./assets/index.css";

import { BrowserRouter } from "react-router";

import lang, { LanguageContext } from "./context/LanguageContext.jsx";
import trainImg from "./assets/train.jpeg";
import { StaticTextContext } from "./context/StaticTextContext.jsx";
import HadithOfTheDay from "./components/Overview/HadithOfTheDay.jsx";
import VerseOfTheDay from "./components/Overview/VerseOfTheDay.jsx";
import CompareR from "./pages/CompareR.jsx";
import LearnCMS from "./pages/Dashboard/LearnCMS.jsx";
import LearnView from "./pages/Dashboard/LearnView.jsx";
import LearnCustom from "./pages/Learn/LearnCustom.jsx";
import QuastionCreate from "./pages/Dashboard/QuastionCreate.jsx";
import OtherQuestions from "./components/Compare Religions/OtherQuestions.jsx";
import { ThemeProvider } from "./context/ThemeProvider.jsx";
createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <LanguageContext>
        <ThemeProvider>
          <StaticTextContext>
            <App />
          </StaticTextContext>
        </ThemeProvider>
      </LanguageContext>
    </BrowserRouter>
  </StrictMode>,
);

// import lang from "./context/LanguageContext.jsx";

// import { StrictMode } from "react";
// import { createRoot } from "react-dom/client";
// import React from "react";

// import "./assets/index.css";

// import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

// import { Toaster } from "react-hot-toast";

// import TextHadithSearch from "./components/Explore/TextHadithSearch.jsx";

// const queryClient = new QueryClient();

// createRoot(document.getElementById("root")).render(
//   <StrictMode>

//     <QueryClientProvider client={queryClient}>
//     <lang.LanguageContext>
//       <TextHadithSearch />
//     </lang.LanguageContext>

//       <Toaster position="top-right" />
//     </QueryClientProvider>
//   </StrictMode>
// );
