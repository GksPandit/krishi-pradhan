import { NavLink } from "react-router-dom";
import { useEffect } from "react";
import {
    LayoutDashboard,
    Archive,
    Package,
    BadgeCheck,
    Truck,
    ChartNoAxesCombined,
    Settings,
    ChevronsUpDown,
    X,
} from "lucide-react";
import logo from "../../assets/logo/logo1.png";

const navigationLinks = [
    {
        label: "Dashboard",
        path: "/admin",
        icon: LayoutDashboard,
        end: true,
    },
    {
        label: "Stock Management",
        path: "/admin/stock-management",
        icon: Archive,
    },
    {
        label: "Orders",
        path: "/admin/orders",
        icon: Package,
    },
    {
        label: "Quality Certifications",
        path: "/admin/licenses",
        icon: BadgeCheck,
    },
    {
        label: "Logistics",
        path: "/admin/logistics",
        icon: Truck,
    },
    {
        label: "Market Analytics",
        path: "/admin/analytics",
        icon: ChartNoAxesCombined,
    },
    {
        label: "Settings",
        path: "/admin/settings",
        icon: Settings,
    },
];

const Sidebar = ({ isOpen, onClose, shouldAnimate }) => {
    useEffect(() => {
        if (!isOpen) return;

        const handleKeyDown = (event) => {
            if (event.key === "Escape") {
                onClose();
            }
        };

        window.addEventListener("keydown", handleKeyDown);

        return () => {
            window.removeEventListener("keydown", handleKeyDown);
        };
    }, [isOpen, onClose]);

    return (
        <aside
            id="admin-sidebar"
            className={`fixed inset-y-0 left-0 z-50 flex w-[260px] shrink-0 flex-col border-r border-line bg-sidebar px-4 py-2 text-white lg:static lg:translate-x-0 lg:transition-none ${shouldAnimate
                    ? "transition-all duration-300 ease-in-out"
                    : "transition-none"
                } ${isOpen
                    ? "translate-x-0"
                    : "-translate-x-full"
                }`}
        >
            {/* Close Button */}
            <button
                type="button"
                onClick={onClose}
                aria-label="Close sidebar"
                className="absolute right-2 top-2 rounded-md p-1.5 text-white/70 hover:bg-white/10 hover:text-white lg:hidden"
            >
                <X size={20} />
            </button>

            {/* Logo */}
            <div className="flex shrink-0 items-center gap-3 px-3 py-8">
                <img
                    src={logo}
                    alt="Krishi Pradhan logo"
                    className="size-12 shrink-0 object-contain"
                />

                <div>
                    <h2 className="text-base font-medium">
                        Krishi Pradhan
                    </h2>
                    <p className="text-xs text-white/70">
                        Global Trade Panel
                    </p>
                </div>
            </div>

            {/* Navigation */}
            <nav className="scrollbar-hide flex min-h-0 flex-1 flex-col gap-2 overflow-y-auto">
                {navigationLinks.map(({ label, path, icon: Icon, end }) => (
                    <NavLink
                        key={path}
                        to={path}
                        end={end}
                        onClick={onClose}
                        className={({ isActive }) =>
                            `flex items-center gap-3 rounded-md px-3 py-3 text-sm font-medium transition-colors ${isActive
                                ? "bg-accent text-sidebar"
                                : "text-white/90 hover:bg-white/10"
                            }`
                        }
                    >
                        <Icon size={19} strokeWidth={1.8} />
                        <span>{label}</span>
                    </NavLink>
                ))}
            </nav>

            {/* User Profile */}
            <div className="mt-4 shrink-0 border-t border-white/15 pt-3">
                <button
                    type="button"
                    className="flex w-full items-center gap-3 rounded-md px-2 py-3 text-left transition-colors hover:bg-white/10"
                >
                    <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-panel text-sm font-semibold text-sidebar">
                        AU
                    </div>

                    <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-medium">
                            Admin User
                        </p>
                        <p className="truncate text-xs text-white/60">
                            Super Admin
                        </p>
                    </div>

                    <ChevronsUpDown
                        size={16}
                        className="text-white/60"
                    />
                </button>
            </div>
        </aside>
    );
};

export default Sidebar;