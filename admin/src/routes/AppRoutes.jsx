import { Routes, Route, Navigate } from "react-router-dom";

import AdminLayout from "../layouts/AdminLayout";

import StockManagement from "../pages/management/StockManagement";
import Logistics from "../pages/management/Logistics";
import Licenses from "../pages/management/Licenses";

import PagePlaceholder from "../components/common/PagePlaceholder";

const AppRoutes = () => {
  return (
    <Routes>
      {/* Login - Outside admin layout */}
      <Route
        path="/login"
        element={<PagePlaceholder title="Admin Login" />}
      />

      {/* Admin layout */}
      <Route path="/" element={<AdminLayout />}>
        <Route
          index
          element={<PagePlaceholder title="Dashboard" />}
        />

        <Route
          path="stock-management"
          element={<StockManagement />}
        />

        <Route
          path="logistics"
          element={<Logistics />}
        />

        <Route
          path="licenses"
          element={<Licenses />}
        />

        <Route
          path="orders"
          element={<PagePlaceholder title="Orders" />}
        />

        <Route
          path="analytics"
          element={<PagePlaceholder title="Market Analytics" />}
        />

        <Route
          path="settings"
          element={<PagePlaceholder title="Settings" />}
        />
      </Route>

      {/* Unknown routes */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
};

export default AppRoutes;