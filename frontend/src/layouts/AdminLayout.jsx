import { useState, useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import Sidebar from "../components/admin/Sidebar";
import Header from "../components/admin/Header";

const AdminLayout = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isAddInventoryOpen, setIsAddInventoryOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const { pathname } = useLocation();

  useEffect(() => {
    setSearchQuery("");
    setIsAddInventoryOpen(false);
    setIsSidebarOpen(false);
  }, [pathname]);

  const openSidebar = () => setIsSidebarOpen(true);
  const closeSidebar = () => setIsSidebarOpen(false);

  return (
    <div className="flex h-dvh overflow-hidden bg-canvas text-ink">
      {/* Mobile Overlay */}
      {isSidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/50 lg:hidden"
          onClick={closeSidebar}
          aria-hidden="true"
        />
      )}

      <Sidebar
        isOpen={isSidebarOpen}
        onClose={closeSidebar}
      />

      <div className="flex min-w-0 flex-1 flex-col">
        <Header
          onMenuClick={openSidebar}
          onAddInventory={() => setIsAddInventoryOpen(true)}
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
        />

        <main className="scrollbar-thin-custom min-h-0 flex-1 overflow-y-auto p-4 lg:p-6">
          <Outlet
            context={{
              isAddInventoryOpen,
              setIsAddInventoryOpen,
              searchQuery,
              setSearchQuery,
            }}
          />
        </main>
      </div>
    </div>
  );
};

export default AdminLayout;