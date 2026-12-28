import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";

import AdminLayout from "./layouts/AdminLayout";
import StockManagement from "./pages/management/StockManagement";

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/admin" replace />} />

        <Route path="/admin" element={<AdminLayout />}>
          <Route
            index
            element={<div className="p-6">Dashboard</div>}
          />

          <Route
            path="stock-management"
            element={<StockManagement />}
          />
        </Route>
      </Routes>
    </BrowserRouter>
  );
};

export default App;