import { Outlet } from "react-router-dom";
import Footer from "../components/public/Footer";
import Navbar from "../components/public/Navbar";

function PublicLayout() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}

export default PublicLayout;
