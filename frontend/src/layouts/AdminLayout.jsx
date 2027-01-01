import { useState, useEffect, useCallback } from "react";
import { Outlet, useLocation } from "react-router-dom";
import Sidebar from "../components/admin/Sidebar";
import Header from "../components/admin/Header";
import AddInventoryDialog from "../components/admin/AddInventoryDialog";
import { initialProducts } from "../data/inventory";

const backgrounds = {
  "/admin/logistics": "bg-white",
  "/admin/licenses": "bg-panel",
  "/admin/settings": "bg-[#bfc9c0]",
};

const AdminLayout = () => {
  const { pathname } = useLocation();

  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isAddInventoryOpen, setIsAddInventoryOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [products, setProducts] = useState(initialProducts);
  const [message, setMessage] = useState("");
  const [lastPath, setLastPath] = useState(pathname);

  // Reset page-specific state when the route changes.
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setSearchQuery("");
    setIsAddInventoryOpen(false);
    setIsSidebarOpen(false);
  }

  useEffect(() => {
    if (!message) return;

    const timer = setTimeout(() => setMessage(""), 3000);
    return () => clearTimeout(timer);
  }, [message]);

  const closeSidebar = useCallback(() => setIsSidebarOpen(false), []);
  const closeAddInventory = useCallback(() => setIsAddInventoryOpen(false), []);

  const addProduct = (product) => {
    setProducts((current) => [product, ...current]);
    closeAddInventory();
    setMessage(`${product.name} added to Stock Management.`);
  };

  return (
    <div className="admin-theme flex h-dvh overflow-hidden bg-canvas text-ink">
      {isSidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/50 lg:hidden"
          onClick={closeSidebar}
          aria-hidden="true"
        />
      )}

      <Sidebar isOpen={isSidebarOpen} onClose={closeSidebar} />

      <div className="flex min-w-0 flex-1 flex-col">
        <Header
          onMenuClick={() => setIsSidebarOpen(true)}
          onAddInventory={() => setIsAddInventoryOpen(true)}
          onNotify={setMessage}
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
        />

        <main
          key={pathname}
          className={`scrollbar-thin-custom min-h-0 flex-1 overflow-y-auto ${
            backgrounds[pathname] ?? "bg-canvas"
          } ${pathname === "/admin/settings" ? "p-2 lg:p-4" : "p-4 lg:p-10"}`}
        >
          <Outlet context={{ searchQuery, products, notify: setMessage }} />
        </main>
      </div>

      {isAddInventoryOpen && (
        <AddInventoryDialog onClose={closeAddInventory} onAdd={addProduct} />
      )}

      {message && (
        <p
          role="status"
          className="fixed bottom-5 right-5 z-[110] max-w-sm rounded-lg bg-sidebar px-4 py-3 text-sm text-white shadow-lg"
        >
          {message}
        </p>
      )}
    </div>
  );
};

export default AdminLayout;
