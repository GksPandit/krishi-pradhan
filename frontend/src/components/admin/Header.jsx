import { Search, Bell, ChartNoAxesCombined, Plus, Menu, Truck } from "lucide-react";
import { useLocation } from "react-router-dom";
import stockAvatar from "../../assets/admin/avatar-stock.jpg";
import logisticsAvatar from "../../assets/admin/avatar-logistics.jpg";
import licensingAvatar from "../../assets/admin/avatar-licensing.jpg";
import settingsAvatar from "../../assets/admin/avatar-settings.jpg";

// Each screen in the design has its own header arrangement.
const screens = {
  "/admin": { search: "Search inventory, orders...", width: "max-w-md lg:ml-10" },
  "/admin/stock-management": { search: "Search inventory...", width: "max-w-sm", avatar: stockAvatar },
  "/admin/logistics": { search: "Search shipments...", width: "max-w-64", avatar: logisticsAvatar },
  "/admin/licenses": { search: "Search certifications...", width: "max-w-md lg:ml-12", avatar: licensingAvatar },
  "/admin/settings": { search: "Search certifications...", width: "max-w-md lg:ml-20", avatar: settingsAvatar },
};

const Header = ({ onMenuClick, onAddInventory, onNotify, searchQuery, setSearchQuery }) => {
  const { pathname } = useLocation();
  const screen = screens[pathname] ?? screens["/admin"];
  const isLogistics = pathname === "/admin/logistics";
  const isCompliance = pathname === "/admin/licenses" || pathname === "/admin/settings";

  const exports = isLogistics ? (
    <p className="hidden items-center gap-2 rounded-lg bg-[#eef2ec] px-3 py-2 text-sm font-semibold text-sidebar md:flex">
      <Truck size={20} />
      Active Exports: 12
    </p>
  ) : (
    <p
      className={`hidden text-sm text-muted md:block ${
        pathname === "/admin" ? "" : "font-semibold"
      }`}
    >
      Active Exports: 12
    </p>
  );

  const icons = (
    <>
      <button
        type="button"
        onClick={() => onNotify("You have no new notifications.")}
        aria-label="Notifications"
        className="relative rounded-md p-2 text-sidebar hover:bg-primary/10"
      >
        <Bell size={20} />
        {pathname === "/admin" && (
          <span className="absolute right-1.5 top-1 size-2 rounded-full bg-red-700" />
        )}
      </button>
      <button
        type="button"
        onClick={() => onNotify("Market Analytics is not part of this design yet.")}
        aria-label="Analytics"
        className="hidden rounded-md p-2 text-sidebar hover:bg-primary/10 sm:block"
      >
        <ChartNoAxesCombined size={20} />
      </button>
    </>
  );

  return (
    <header className="flex h-16 shrink-0 items-center justify-between gap-4 border-b border-line bg-panel px-4 lg:px-10">
      <div className="flex min-w-0 flex-1 items-center gap-3">
        <button
          type="button"
          onClick={onMenuClick}
          aria-label="Open sidebar"
          className="rounded-md p-2 text-primary hover:bg-primary/10 lg:hidden"
        >
          <Menu size={22} />
        </button>

        <div className={`relative w-full ${screen.width}`}>
          <Search
            size={18}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-muted"
          />
          <input
            type="search"
            aria-label={screen.search}
            placeholder={screen.search}
            value={searchQuery}
            onChange={(event) => setSearchQuery(event.target.value)}
            className={`h-10 w-full rounded-md border bg-[#eef2ec] pl-10 pr-3 text-sm outline-none placeholder:text-muted focus:border-primary ${
              isLogistics ? "border-transparent" : "border-line"
            }`}
          />
        </div>
      </div>

      <div className="flex shrink-0 items-center gap-2 sm:gap-3">
        {isCompliance ? (
          <>
            {icons}
            <span className="mx-2 hidden h-6 w-px bg-line md:block" />
            {exports}
          </>
        ) : (
          <>
            {exports}
            {icons}
          </>
        )}

        <button
          type="button"
          onClick={onAddInventory}
          aria-label="Add inventory"
          className={`ml-1 flex h-8 items-center gap-2 bg-primary px-4 font-label text-xs font-semibold tracking-wide text-white hover:bg-sidebar ${
            pathname === "/admin" ? "!h-10 rounded-lg !text-sm !font-normal" : "rounded"
          }`}
        >
          <Plus size={16} />
          <span className="hidden sm:inline">Add Inventory</span>
        </button>

        {screen.avatar && (
          <img
            src={screen.avatar}
            alt="Your profile"
            className="ml-2 size-8 rounded-full border border-line object-cover"
          />
        )}
      </div>
    </header>
  );
};

export default Header;
