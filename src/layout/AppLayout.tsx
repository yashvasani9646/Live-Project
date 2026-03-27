import { SidebarProvider, useSidebar } from "../context/SidebarContext";
import { Outlet } from "react-router";
import AppHeader from "./AppHeader";
import Backdrop from "./Backdrop";
import AppSidebar from "./AppSidebar";
import { useState } from "react";

const LayoutContent: React.FC = () => {
  const { isExpanded, isHovered, isMobileOpen } = useSidebar();

  // Header show/hide state (optional)
  const [showHeader, setShowHeader] = useState(true);

  return (
    <div className="min-h-screen xl:flex relative">
      {/* Sidebar + Backdrop */}
      <div className="relative z-[40]"> {/* Sidebar z-index 40 */}
        <AppSidebar />
        <Backdrop />
      </div>

      <div
        className={`flex-1 transition-all duration-300 ease-in-out
          ${isExpanded || isHovered ? "lg:ml-[290px]" : "lg:ml-[90px]"}
          ${isMobileOpen ? "ml-0" : ""}`}
      >
        {/* Header with higher z-index than sidebar */}
        {showHeader && (
          <div className="relative z-[50]"> {/* Header z-index 50 */}
            <AppHeader />
          </div>
        )}

        {/* Page content */}
        <div className="p-4 mx-auto max-w-(--breakpoint-2xl) md:p-6">
          {/* Pass toggle function to child pages */}
          <Outlet context={{ setShowHeader }} />
        </div>
      </div>
    </div>
  );
};

const AppLayout: React.FC = () => {
  return (
    <SidebarProvider>
      <LayoutContent />
    </SidebarProvider>
  );
};

export default AppLayout;

