import { NavLink, useLocation } from "react-router-dom";
import { useEffect } from "react";
import {
  LayoutDashboard,
  Archive,
  Handshake,
  BadgeCheck,
  Truck,
  ChartNoAxesCombined,
  Settings,
  X,
} from "lucide-react";
import logo from "../../assets/admin/logo.png";
import avatar from "../../assets/admin/avatar-sidebar.jpg";

const navigationLinks = [
  { label: "Dashboard", path: "/admin", icon: LayoutDashboard, end: true },
  { label: "Stock Management", path: "/admin/stock-management", icon: Archive },
  { label: "Orders", path: "/admin/orders", icon: Handshake },
  { label: "Quality Certifications", path: "/admin/licenses", icon: BadgeCheck },
  { label: "Logistics", path: "/admin/logistics", icon: Truck },
  { label: "Market Analytics", path: "/admin/analytics", icon: ChartNoAxesCombined },
  { label: "Settings", path: "/admin/settings", icon: Settings },
];

const Sidebar = ({ isOpen, onClose }) => {
  const { pathname } = useLocation();
  // The dashboard screen uses larger nav text and shows the signed-in user.
  const isDashboard = pathname === "/admin";

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") onClose();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  return (
    <aside
      id="admin-sidebar"
      className={`fixed inset-y-0 left-0 z-50 flex w-[260px] shrink-0 flex-col bg-sidebar font-label text-white transition-[transform,visibility] duration-300 ease-in-out lg:static lg:visible lg:translate-x-0 ${
        isOpen ? "visible translate-x-0" : "invisible -translate-x-full"
      }`}
    >
      <button
        type="button"
        onClick={onClose}
        aria-label="Close sidebar"
        className="absolute right-2 top-2 rounded-md p-1.5 text-white/70 hover:bg-white/10 hover:text-white lg:hidden"
      >
        <X size={20} />
      </button>

      {/* Logo */}
      <div className="flex items-center gap-2.5 px-6 pb-12 pt-8">
        <img src={logo} alt="Krishi Pradhan logo" className="h-11 w-auto" />
        <div className="font-heading leading-tight">
          <p className="text-lg text-[#8fd3a5]">Krishi Pradhan</p>
          <p className="text-xs font-semibold text-[#6fae86]">Global Trade Panel</p>
        </div>
      </div>

      {/* Navigation */}
      <nav className="scrollbar-hide flex min-h-0 flex-1 flex-col gap-1.5 overflow-y-auto px-4">
        {navigationLinks.map(({ label, path, icon: Icon, end }) => (
          <NavLink
            key={path}
            to={path}
            end={end}
            onClick={onClose}
            className={({ isActive }) =>
              `flex h-11 shrink-0 items-center gap-3 rounded px-4 transition-colors ${
                isDashboard ? "text-[15px]" : "text-xs font-semibold tracking-wide"
              } ${
                isActive ? "bg-accent text-[#4d5f00]" : "text-white hover:bg-white/10"
              }`
            }
          >
            <Icon size={20} />
            <span>{label}</span>
          </NavLink>
        ))}
      </nav>

      {isDashboard && (
        <div className="flex shrink-0 items-center gap-3 border-t border-white/15 px-6 py-4">
          <img src={avatar} alt="" className="size-10 rounded-lg object-cover" />
          <div>
            <p className="text-[15px]">Admin User</p>
            <p className="text-xs text-[#6fae86]">Super Admin</p>
          </div>
        </div>
      )}
    </aside>
  );
};

export default Sidebar;
