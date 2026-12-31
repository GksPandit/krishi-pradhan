import { lazy, Suspense } from "react";
import {
  Link,
  Navigate,
  Route,
  Routes,
} from "react-router-dom";

// Layouts
import PublicLayout from "../layouts/PublicLayout";
import AdminLayout from "../layouts/AdminLayout";

// Public Pages
import About from "../pages/public/About";
import Home from "../pages/public/Home";
import Product from "../pages/public/Product";

// Management Pages
import StockManagement from "../pages/management/StockManagement";
import Logistics from "../pages/management/Logistics";
import Licenses from "../pages/management/Licenses";

function RoutePlaceholder({ title }) {
  return (
    <section className="mx-auto flex min-h-[50vh] max-w-5xl items-center justify-center px-5 text-center">
      <div>
        <h1 className="text-3xl font-bold text-[#203126]">
          {title}
        </h1>

        <p className="mt-3 text-sm text-slate-500">
          Page content is not available yet.
        </p>
      </div>
    </section>
  );
}

function lazyPage(loader, title) {
  return lazy(async () => {
    const pageModule = await loader();

    return {
      default:
        pageModule.default ??
        (() => <RoutePlaceholder title={title} />),
    };
  });
}

const Contact = lazyPage(
  () => import("../pages/public/Contact"),
  "Contact"
);

const Supply = lazyPage(
  () => import("../pages/public/Supply"),
  "Supply"
);

function NotFound() {
  return (
    <main className="flex min-h-[60vh] flex-col items-center justify-center px-5 text-center">
      <p className="text-sm font-semibold text-[#2E7D32]">
        404
      </p>

      <h1 className="mt-2 text-3xl font-bold text-[#203126]">
        Page not found
      </h1>

      <p className="mt-3 text-sm text-slate-500">
        The page you are looking for does not exist.
      </p>

      <Link
        to="/"
        className="mt-6 rounded-xl bg-[#2E7D32] px-5 py-3 text-sm font-semibold text-white hover:bg-[#25672a]"
      >
        Back to home
      </Link>
    </main>
  );
}

export default function AppRoutes() {
  return (
    <Suspense fallback={<RoutePlaceholder title="Loading page" />}>
      <Routes>
        {/* Public Routes */}
        <Route element={<PublicLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/products" element={<Product />} />
          <Route path="/supply" element={<Supply />} />
          <Route path="/contact" element={<Contact />} />
        </Route>

        {/* Admin Login */}
        <Route
          path="/admin/login"
          element={<RoutePlaceholder title="Admin Login" />}
        />

        {/* Admin Routes */}
        <Route path="/admin" element={<AdminLayout />}>
          {/* Dashboard */}
          <Route
            index
            element={<RoutePlaceholder title="Admin Dashboard" />}
          />

          {/* Management Pages */}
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

          {/* Stock Route Alias */}
          <Route
            path="stock"
            element={<Navigate to="/admin/stock-management" replace />}
          />

          {/* Other Admin Pages */}
          <Route
            path="products"
            element={<RoutePlaceholder title="Admin Products" />}
          />

          <Route
            path="orders"
            element={<RoutePlaceholder title="Orders" />}
          />

          <Route
            path="analytics"
            element={<RoutePlaceholder title="Market Analytics" />}
          />

          <Route
            path="settings"
            element={<RoutePlaceholder title="Settings" />}
          />
        </Route>

        {/* Not Found */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Suspense>
  );
}