import { Outlet } from "react-router-dom";

import Navbar from "../components/NavBar";
import Footer from "../components/Footer";

const MainLayout = () => {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Navbar - Always visible */}
      <Navbar></Navbar>

      {/* Main Content - Changes based on route */}
      <main className="grow">
        <Outlet />
      </main>

      {/* Footer - Always visible */}
      <Footer></Footer>
    </div>
  );
};

export default MainLayout;
