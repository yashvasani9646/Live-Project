import { useCallback, useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  GridIcon,
  CalenderIcon,
  HorizontaLDots,
  UserCircleIcon,
  BoxCubeIcon,
} from "../icons";
import { CiUser } from "react-icons/ci";
import { IoIosBody } from "react-icons/io";
import { IoChevronDown } from "react-icons/io5";
import { useSidebar } from "../context/SidebarContext";

/* =======================
   TYPES
======================= */
type NavItem = {
  name: string;
  icon: React.ReactNode;
  path?: string;
  children?: { name: string; path: string }[];
};

const AppSidebar = () => {
  const { isExpanded, isMobileOpen, isHovered, setIsHovered } = useSidebar();
  const location = useLocation();

  const [role, setRole] = useState("user");
  const [userId, setUserId] = useState("1");
  const [openProfile, setOpenProfile] = useState(false);

  useEffect(() => {
    const r = localStorage.getItem("role");
    const u = localStorage.getItem("userId");

    if (r) setRole(r);
    if (u) setUserId(u);
  }, []);

  /* =======================
     USER MENU
  ======================= */
  const userNavItems: NavItem[] = [
    { name: "Dashboard", icon: <GridIcon />, path: "/" },
    {
      name: "Time Sheet",
      icon: <CalenderIcon />,
      path: `/timesheet/${userId}`,
    },
    { name: "Leave", icon: <CiUser />, path: "/leaveserver/1" },
    {
      name: "User Profile",
      icon: <UserCircleIcon />,
      children: [
        { name: "Personal Detail", path: "/admin-detail/personal" },
        { name: "Bank Detail", path: "/admin-detail/bank" },
        { name: "Company Detail", path: "/admin-detail/company" },
      ],
    },
  ];

  /* =======================
     ADMIN MENU
  ======================= */
  const adminNavItems: NavItem[] = [
    { name: "Dashboard", icon: <GridIcon />, path: "/" },
    { name: "User", icon: <IoIosBody />, path: "/user" },
    {
      name: "Company Detail",
      icon: <BoxCubeIcon />,
      path: "/companydetail",
    },
    {
      name: "Leave Detail",
      icon: <CiUser />,
      path: "/leave",
      
    },
    {
      name: "Holiday",
      icon: <CalenderIcon />,
      path: "/holiday",
    },
  ];

  const activeMenus = role === "admin" ? adminNavItems : userNavItems;

  const isActive = useCallback(
    (path: string) => location.pathname === path,
    [location.pathname]
  );

  return (
    <aside
      className={`fixed top-0 left-0 z-50 h-screen bg-white border-r
      transition-all duration-300 flex flex-col
      ${isExpanded || isHovered ? "w-[290px]" : "w-[90px]"}
      ${isMobileOpen ? "translate-x-0" : "-translate-x-full"}
      lg:translate-x-0`}
      onMouseEnter={() => !isExpanded && setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* HEADER */}
      <div className="p-6 text-center font-bold text-xl">
        {role === "admin" ? "Admin Panel" : "User Panel"}
      </div>

      {/* MENU */}
      <nav className="px-4 flex-1 overflow-y-auto">
        <h2 className="text-xs uppercase text-gray-400 mb-4">
          {isExpanded || isHovered ? "Menu" : <HorizontaLDots />}
        </h2>

        <ul className="flex flex-col gap-3">
          {activeMenus.map((nav) => (
            <li key={nav.name}>
              {/* NORMAL LINK */}
              {!nav.children && nav.path && (
                <Link
                  to={nav.path}
                  className={`menu-item ${
                    isActive(nav.path)
                      ? "menu-item-active"
                      : "menu-item-inactive"
                  }`}
                >
                  <span className="menu-item-icon-size">{nav.icon}</span>
                  {(isExpanded || isHovered || isMobileOpen) && (
                    <span>{nav.name}</span>
                  )}
                </Link>
              )}

              {/* DROPDOWN */}
              {nav.children && (
                <>
                  <button
                    onClick={() => setOpenProfile((p) => !p)}
                    className="menu-item menu-item-inactive w-full
                      flex items-center justify-between"
                  >
                    <div className="flex items-center gap-3">
                      <span className="menu-item-icon-size">{nav.icon}</span>
                      {(isExpanded || isHovered || isMobileOpen) && (
                        <span>{nav.name}</span>
                      )}
                    </div>

                    {(isExpanded || isHovered || isMobileOpen) && (
                      <IoChevronDown
                        size={16}
                        className={`text-gray-400 transition-transform duration-300
                          ${openProfile ? "rotate-180" : "rotate-0"}`}
                      />
                    )}
                  </button>

                  {openProfile &&
                    (isExpanded || isHovered || isMobileOpen) && (
                      <ul className="ml-10 mt-2 flex flex-col gap-2">
                        {nav.children.map((child) => (
                          <li key={child.name}>
                            <Link
                              to={child.path}
                              className={`menu-item text-sm ${
                                isActive(child.path)
                                  ? "menu-item-active"
                                  : "menu-item-inactive"
                              }`}
                            >
                              {child.name}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    )}
                </>
              )}
            </li>
          ))}
        </ul>
      </nav>
    </aside>
  );
};

export default AppSidebar;
