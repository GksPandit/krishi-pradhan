import { lazy, Suspense } from "react";
import { Link, Navigate, Route, Routes } from "react-router-dom";
import PublicLayout from "../layouts/PublicLayout";
import About from "../pages/public/About";
import Home from "../pages/public/Home";
import Product from "../pages/public/Product";

function RoutePlaceholder({ title }) {
  return (
    <section className="mx-auto flex min-h-[50vh] max-w-5xl items-center justify-center px-5 text-center">
      <div>
        <h1 className="text-3xl font-bold text-[#203126]">{title}</h1>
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
        pageModule.default ?? (() => <RoutePlaceholder title={title} />),
    };
  });
}

const Contact = lazyPage(() => import("../pages/public/Contact"), "Contact");
const Supply = lazyPage(() => import("../pages/public/Supply"), "Supply");

// Admin panel is loaded only when an admin address is opened.
const AdminLayout = lazy(() => import("../layouts/AdminLayout"));
const Login = lazy(() => import("../pages/admin/Login"));
const Dashboard = lazy(() => import("../pages/admin/Dashboard"));
const StockManagement = lazy(() => import("../pages/admin/StockManagement"));
const Licenses = lazy(() => import("../pages/admin/Licenses"));
const Logistics = lazy(() => import("../pages/admin/Logistics"));
const Settings = lazy(() => import("../pages/admin/Settings"));

const adminPlaceholderRoutes = [
  ["products", "Admin products"],
  ["orders", "Orders"],
  ["analytics", "Market analytics"],
];

function NotFound() {
  return (
    <main className="flex min-h-[60vh] flex-col items-center justify-center px-5 text-center">
      <p className="text-sm font-semibold text-[#2E7D32]">404</p>
      <h1 className="mt-2 text-3xl font-bold text-[#203126]">Page not found</h1>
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
        <Route element={<PublicLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/products" element={<Product />} />
          <Route path="/supply" element={<Supply />} />
          <Route path="/contact" element={<Contact />} />
        </Route>

        <Route path="/admin/login" element={<Login />} />

        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<Dashboard />} />
          <Route path="stock" element={<Navigate to="/admin/stock-management" replace />} />
          <Route path="stock-management" element={<StockManagement />} />
          <Route path="licenses" element={<Licenses />} />
          <Route path="logistics" element={<Logistics />} />
          <Route path="settings" element={<Settings />} />
          {adminPlaceholderRoutes.map(([path, title]) => (
            <Route key={path} path={path} element={<RoutePlaceholder title={title} />} />
          ))}
        </Route>

        <Route path="*" element={<NotFound />} />
      </Routes>
    </Suspense>
  );
}
