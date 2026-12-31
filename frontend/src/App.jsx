import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";

import AdminLayout from "./layouts/AdminLayout";
import StockManagement from "./pages/management/StockManagement";
import Logistics from "./pages/management/Logistics";
import Licenses from "./pages/management/Licenses";

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/admin" replace />} />

        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<div className="p-6">Dashboard</div>} />
          <Route path="stock-management" element={<StockManagement />} />
          <Route path="logistics" element={<Logistics />} />
          <Route path="licenses" element={<Licenses />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
};

export default App;