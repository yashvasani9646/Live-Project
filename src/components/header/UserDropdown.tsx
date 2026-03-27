import { useState } from "react";
import { DropdownItem } from "../ui/dropdown/DropdownItem";
import { Dropdown } from "../ui/dropdown/Dropdown";
import { Link } from "react-router";

export default function UserDropdown() {
  const [isOpen, setIsOpen] = useState(false);

  const role = localStorage.getItem("role");
  const name =
    localStorage.getItem("name") || (role === "admin" ? "Admin" : "User");
  const email =
    localStorage.getItem("email") ||
    (role === "admin" ? "admin@email.com" : "user@email.com");

  function toggleDropdown() {
    setIsOpen(!isOpen);
  }

  function closeDropdown() {
    setIsOpen(false);
  }

  return (
    <div className="relative">
      <button
        onClick={toggleDropdown}
        className="flex items-center text-gray-700 dropdown-toggle dark:text-gray-400"
      >
        <span className="mr-3 overflow-hidden rounded-full h-11 w-11">
          <img src="/images/yashphoto.png" alt="User" />
        </span>

        {/* 👇 TOP NAME */}
        <span className="block mr-1 font-medium text-theme-sm">
          {role === "admin" ? "Admin" : name}
        </span>

        <svg
          className={`stroke-gray-500 transition-transform duration-200 ${
            isOpen ? "rotate-180" : ""
          }`}
          width="18"
          height="20"
          viewBox="0 0 18 20"
          fill="none"
        >
          <path
            d="M4.3125 8.65625L9 13.3437L13.6875 8.65625"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>

      <Dropdown
        isOpen={isOpen}
        onClose={closeDropdown}
        className="absolute right-0 mt-[17px] flex w-[260px] flex-col rounded-2xl
        border border-gray-200 bg-white p-3 shadow-theme-lg"
      >
        {/* 👇 DROPDOWN HEADER */}
        <div>
          <span className="block font-medium text-gray-700 text-theme-sm">
            {role === "admin" ? "Admin" : name}
          </span>
          <span className="mt-0.5 block text-theme-xs text-gray-500">
            {email}
          </span>
        </div>

        <ul className="flex flex-col gap-1 pt-4 pb-3 border-b border-gray-200">
          <li>
            <DropdownItem
              // onItemClick={closeDropdown}
              tag="a"
              // to="/profile"
              className="flex items-center gap-3 px-3 py-2 font-medium text-gray-700
              rounded-lg hover:bg-gray-100"
            >
              Edit profile
            </DropdownItem>
          </li>
          <li>
            <DropdownItem
              // onItemClick={closeDropdown}
              tag="a"
              // to="/profile"
              className="flex items-center gap-3 px-3 py-2 font-medium text-gray-700
              rounded-lg hover:bg-gray-100"
            >
              Account settings
            </DropdownItem>
          </li>
          <li>
            <DropdownItem
              // onItemClick={closeDropdown}
              tag="a"
              // to="/profile"
              className="flex items-center gap-3 px-3 py-2 font-medium text-gray-700
              rounded-lg hover:bg-gray-100"
            >
              Support
            </DropdownItem>
          </li>
        </ul>

        {/* LOGOUT */}
        <Link
          to="/signin"
          onClick={() => {
            localStorage.clear();
          }}
          className="flex items-center gap-3 px-3 py-2 mt-3 font-medium text-gray-700
          rounded-lg hover:bg-gray-100"
        >
          Sign out
        </Link>
      </Dropdown>
    </div>
  );
}
