import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";

import AdminLayout from "./layouts/AdminLayout";
import About from "./pages/public/About";
import Product from "./pages/public/Product";

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/admin" replace />} />
        <Route path="/about" element={<About />} />
        <Route path="/products" element={<Product />} />

        <Route path="/admin" element={<AdminLayout />}>
          <Route
            index
            element={<div className="p-6">Dashboard</div>}
          />
        </Route>
      </Routes>
    </BrowserRouter>
  );
};

export default App;
