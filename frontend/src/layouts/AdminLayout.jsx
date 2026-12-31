import { useState, useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import Sidebar from "../components/admin/Sidebar";
import Header from "../components/admin/Header";

const AdminLayoutContent = () => {
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);
    const [isAddInventoryOpen, setIsAddInventoryOpen] = useState(false);
    const [searchQuery, setSearchQuery] = useState("");
    const [shouldAnimate, setShouldAnimate] = useState(false);

    const openSidebar = () => {
        setShouldAnimate(true);
        setIsSidebarOpen(true);
    };

    const closeSidebar = () => {
        setIsSidebarOpen(false);
    };

    useEffect(() => {
        const mediaQuery = window.matchMedia("(min-width: 1024px)");

        const handleBreakpointChange = () => {
            setShouldAnimate(false);
            setIsSidebarOpen(false);
        };

        mediaQuery.addEventListener("change", handleBreakpointChange);

        return () => {
            mediaQuery.removeEventListener("change", handleBreakpointChange);
        };
    }, []);

    return (
        <div className="flex h-dvh overflow-hidden bg-canvas text-ink">
            {/* Mobile Overlay */}
            <div
                onClick={closeSidebar}
                aria-hidden="true"
                className={`fixed inset-0 z-40 bg-black/50 transition-opacity duration-300 ease-in-out motion-reduce:transition-none lg:hidden ${isSidebarOpen
                    ? "opacity-100"
                    : "pointer-events-none opacity-0"
                    }`}
            />

            {/* Sidebar */}
            <Sidebar
                isOpen={isSidebarOpen}
                onClose={closeSidebar}
                shouldAnimate={shouldAnimate}
            />

            {/* Main Layout */}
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

const AdminLayout = () => {
    const { pathname } = useLocation();

    return <AdminLayoutContent key={pathname} />;
};

export default AdminLayout;