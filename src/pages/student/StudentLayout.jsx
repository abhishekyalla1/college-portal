import { Outlet, NavLink, useNavigate } from "react-router-dom";
import { useState } from "react";
import {
  FaBars,
  FaBell,
  FaUserCircle,
  FaSignOutAlt,
  FaThLarge,
  FaGraduationCap,
  FaBook,
  FaFilePdf,
  FaMapMarkerAlt,
  FaUser,
} from "react-icons/fa";

export default function StudentLayout() {
  const navigate = useNavigate();
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const student = {
    name: "Rajesh Kumar",
    roll: "11223452121111",
  };

  return (
    <div className="flex h-screen bg-gradient-to-br from-[#c2aaa8] via-[#d06a50] to-[#ce3b1d]">

      {/* Overlay for mobile */}
      {mobileOpen && (
        <div
          className="fixed inset-0 bg-black/40 z-40 md:hidden"
          onClick={() => setMobileOpen(false)}
        />
      )}

      {/* SIDEBAR */}
      <div
        className={`fixed md:static z-50 top-0 left-0 h-screen bg-red-100 shadow-lg
  flex flex-col transition-all duration-300
  ${collapsed ? "md:w-20" : "md:w-64"}
  ${mobileOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"}
  w-64`}
      >
        {/* Logo */}
        <div className="flex items-center gap-3 p-5">
          <div className="bg-red-600 text-white w-10 h-10 flex items-center justify-center rounded-full font-bold">
            A
          </div>
          {!collapsed && (
            <div>
              <h2 className="font-bold text-lg">Aditya Degree College</h2>
              <p className="text-xs text-gray-500">Student Portal</p>
            </div>
          )}
        </div>

        {/* Links */}
        <div className="mt-6 space-y-2 px-3 flex-1  overflow-y-auto">
          <SidebarLink to="/student/dashboard" icon={<FaThLarge />} text="Dashboard" collapsed={collapsed} />
          <SidebarLink to="/student/groups" icon={<FaGraduationCap />} text="Degree Groups" collapsed={collapsed} />
          <SidebarLink to="/student/subjects" icon={<FaBook />} text="Subjects" collapsed={collapsed} />
          <SidebarLink to="/student/pdfs" icon={<FaFilePdf />} text="PDFs" collapsed={collapsed} />
          <SidebarLink to="/student/location" icon={<FaMapMarkerAlt />} text="Location" collapsed={collapsed} />
          <SidebarLink to="/student/profile" icon={<FaUser />} text="Profile" collapsed={collapsed} />
        </div>

        {/* Logout */}
        <div className="p-3  border-t mt-auto">
  <button
    onClick={() => {
      localStorage.removeItem("role");
      navigate("/");
    }}
    className="flex items-center gap-3 text-red-600 w-full p-3 hover:bg-red-200 rounded-lg"
  >
    <FaSignOutAlt />
    {!collapsed && "Logout"}
  </button>
</div>

      </div>

      {/* MAIN CONTENT */}
      <div className="flex-1 flex flex-col w-full overflow-y-auto">

        {/* TOP BAR */}
        <div className="flex justify-between items-center bg-red-100 shadow px-4 md:px-8 py-4">

          <div className="flex items-center gap-4">
            <button
              onClick={() =>
                window.innerWidth < 768
                  ? setMobileOpen(!mobileOpen)
                  : setCollapsed(!collapsed)
              }
              className="text-gray-700 text-xl"
            >
              <FaBars />
            </button>

            <h2 className="text-base md:text-lg font-semibold">
              Aditya Degree College
            </h2>
          </div>

          <div className="flex items-center gap-4 md:gap-6">
            <FaBell className="text-gray-600 text-lg" />

            <div className="hidden sm:flex items-center gap-3  px-4 py-2 rounded-full">
              <FaUserCircle className="text-red-600" />
              <div className="text-sm">
                <p className="font-semibold">{student.name}</p>
                <p className="text-xs text-gray-500">{student.roll}</p>
              </div>
            </div>
          </div>
        </div>

        {/* PAGE CONTENT */}
        <div className="p-4 md:p-8">
          <Outlet />
        </div>
      </div>
    </div>
  );
}

function SidebarLink({ to, icon, text, collapsed }) {
  return (
    <NavLink
      to={to}
      className={({ isActive }) =>
        `flex items-center gap-3 p-3 rounded-lg transition ${
          isActive
            ? "bg-red-600 text-white"
            : "text-gray-700 hover:bg-gray-100"
        }`
      }
    >
      {icon}
      {!collapsed && text}
    </NavLink>
  );
}
