import { Routes, Route } from "react-router-dom";
import RootLayout from "@/components/layout/RootLayout";
import ErrorBoundary from "@/components/common/ErrorBoundary";
import HomePage from "@/pages/HomePage";
import DashboardPage from "@/pages/DashboardPage";
import NotFoundPage from "@/pages/NotFoundPage";
import { ROUTES } from "@/lib/constants";

export default function App() {
  return (
    <ErrorBoundary>
      <Routes>
        <Route element={<RootLayout />}>
          <Route path={ROUTES.HOME} element={<HomePage />} />
          <Route path={ROUTES.DASHBOARD} element={<DashboardPage />} />
          <Route path={ROUTES.NOT_FOUND} element={<NotFoundPage />} />
        </Route>
      </Routes>
    </ErrorBoundary>
  );
}
