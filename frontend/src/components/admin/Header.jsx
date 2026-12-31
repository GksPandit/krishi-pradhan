import {
    Search,
    Bell,
    ChartNoAxesCombined,
    Plus,
    Menu,
} from "lucide-react";
import { useLocation } from "react-router-dom";

const Header = ({
    onMenuClick,
    onAddInventory,
    searchQuery,
    setSearchQuery,
}) => {
    const { pathname } = useLocation();

    const isLogisticsPage = pathname === "/admin/logistics";
    const isStockPage = pathname === "/admin/stock-management";
    const isLicensesPage = pathname === "/admin/licenses";
    const searchPlaceholder = isStockPage
        ? "Search inventory..."
        : isLogisticsPage
            ? "Search shipments..."
            : isLicensesPage
                ? "Search licenses..."
                : "Search...";
    return (
        <header className="flex h-16 shrink-0 items-center justify-between gap-4 border-b border-line bg-panel px-4 lg:px-6">
            {/* Left Section */}
            <div className="flex min-w-0 flex-1 items-center gap-3">
                {/* Mobile Menu */}
                <button
                    type="button"
                    onClick={onMenuClick}
                    aria-label="Open sidebar"
                    className="rounded-md p-2 text-primary hover:bg-primary/10 lg:hidden"
                >
                    <Menu size={22} />
                </button>

                {/* Search */}
                <div className="relative w-full max-w-sm">
                    <Search
                        size={18}
                        className="absolute left-3 top-1/2 -translate-y-1/2 text-muted"
                    />

                    <input
                        type="search"
                        aria-label={searchPlaceholder}
                        placeholder={searchPlaceholder}
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full rounded-md border border-line bg-white/40 py-2 pl-10 pr-3 text-sm outline-none placeholder:text-muted focus:border-primary focus:ring-1 focus:ring-primary"
                    />
                </div>
            </div>

            {/* Right Section */}
            <div className="flex shrink-0 items-center gap-2 sm:gap-4">
                <p className="hidden text-xs text-muted xl:block">
                    Active Exports:{" "}
                    <span className="font-semibold text-ink">12</span>
                </p>

                {/* Notifications */}
                <button
                    type="button"
                    aria-label="Notifications"
                    className="relative rounded-md p-2 text-primary hover:bg-primary/10"
                >
                    <Bell size={20} />
                    <span className="absolute right-2 top-1.5 size-2 rounded-full bg-red-500" />
                </button>

                {/* Analytics */}
                <button
                    type="button"
                    aria-label="Analytics"
                    className="hidden rounded-md p-2 text-primary hover:bg-primary/10 md:block"
                >
                    <ChartNoAxesCombined size={20} />
                </button>

                {/* Add Inventory */}
                {isStockPage && (
                    <button
                        type="button"
                        onClick={onAddInventory}
                        className="flex cursor-pointer items-center gap-2 rounded-md bg-primary px-3 py-2 text-sm font-medium text-white transition-colors hover:bg-sidebar"
                    >
                        <Plus size={18} />

                        <span className="hidden sm:inline">
                            Add Inventory
                        </span>
                    </button>
                )}
            </div>
        </header>
    );
};

export default Header;