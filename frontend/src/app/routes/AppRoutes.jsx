import { lazy, Suspense } from "react";
import { Routes, Route } from "react-router-dom";

import MainLayout from "../layouts/MainLayout";
import ErrorBoundary from "../../shared/UI/ErrorBoundary";
import Spinner from "../../shared/UI/Spinner";

const Home = lazy(() =>
  import("../../features/landing/pages/Home")
);

const Survey = lazy(() =>
  import("../../features/survey/pages/Survey")
);

const AboutUs = lazy(() =>
  import("../../features/about/pages/AboutUs")
);

const DetailedDiseases = lazy(() =>
  import("../../features/diseases/pages/DeatailedDiseases")
);

const Terms = lazy(() =>
  import("../../features/about/pages/Terms")
);

const NotFound = lazy(() =>
  import("../../shared/UI/NotFound")
);

function LoadingFallback() {
  return (
    <div className="min-h-dvh flex items-center justify-center bg-(--bg)">
      <Spinner />
    </div>
  );
}

export default function AppRoutes() {
  return (
    <ErrorBoundary>
      <Suspense fallback={<LoadingFallback />}>
        <Routes>
          <Route element={<MainLayout />}>
            <Route path="/" element={<Home />} />
            <Route path="/survey" element={<Survey />} />
            <Route path="/about-us" element={<AboutUs />} />
            <Route path="/diseases" element={<DetailedDiseases />} />
            <Route path="/terms" element={<Terms />} />
            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
      </Suspense>
    </ErrorBoundary>
  );
}
