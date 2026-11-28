import { lazy, Suspense } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/react";
import { BASE_URL } from "./utils/basePath";
import "./App.css";

const CharacterModel = lazy(() => import("./components/Character"));
const MainContainer = lazy(() => import("./components/MainContainer"));
const MyWorks = lazy(() => import("./pages/MyWorks"));
const Play = lazy(() => import("./pages/Play"));
import { LoadingProvider } from "./context/LoadingProvider";

const App = () => {
  // Vercel injects its script paths at /_vercel/*. GitHub Pages has no such
  // paths, so only load Vercel's analytics packages on a Vercel deployment.
  const isVercelDeployment =
    typeof window !== "undefined" &&
    (Boolean(import.meta.env.VITE_VERCEL) ||
      window.location.hostname.endsWith(".vercel.app"));

  return (
    <BrowserRouter basename={BASE_URL.replace(/\/$/, "") || "/"}>
      <Routes>
        <Route
          path="/"
          element={
            <LoadingProvider>
              <Suspense>
                <MainContainer>
                  <Suspense>
                    <CharacterModel />
                  </Suspense>
                </MainContainer>
              </Suspense>
            </LoadingProvider>
          }
        />
        <Route
          path="/myworks"
          element={
            <Suspense fallback={<div>Loading...</div>}>
              <MyWorks />
            </Suspense>
          }
        />
        <Route
          path="/play"
          element={
            <Suspense fallback={<div>Loading...</div>}>
              <Play />
            </Suspense>
          }
        />
      </Routes>
      {isVercelDeployment && <Analytics />}
      {isVercelDeployment && <SpeedInsights />}
    </BrowserRouter>
  );
};

export default App;
