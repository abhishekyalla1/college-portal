import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { useContext } from "react";
import { ThemeContext } from "../context/ThemeContext";
import {
  FaMoon,
  FaSun,
  FaBell,
  FaUserCircle,
  FaSearch,
  FaMapMarkerAlt,
  FaUser,
  FaSignOutAlt,
} from "react-icons/fa";
import { useState,useRef,useEffect } from "react";



export default function Dashboard() {
  const role = localStorage.getItem("role");
  const notificationRef = useRef(null);

  const [showNotifications, setShowNotifications] = useState(false);
 const absentStudentsToday = [
  {
    id: "21CS101",
    name: "Prasad Venkata Sai",
    phone: "+91 9876543210",
  },
  {
    id: "21CS102",
    name: "Lakshmi Devi",
    phone: "+91 9123456780",
  },
  {
    id: "21CS103",
    name: "Ravi Kumar",
    phone: "+91 9988776655",
  },
];


useEffect(() => {
  function handleClickOutside(event) {
    if (
      notificationRef.current &&
      !notificationRef.current.contains(event.target)
    ) {
      setShowNotifications(false);
    }
  }

  document.addEventListener("mousedown", handleClickOutside);

  return () => {
    document.removeEventListener("mousedown", handleClickOutside);
  };
}, []);

  const navigate = useNavigate();
  const { dark, setDark } = useContext(ThemeContext);

  const isFaculty = role === "faculty";

  const user = {
    name: "Dr. Ramesh Kumar",
    id: "EMP001",
    department: "Computer Science",
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: 40 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -40 }}
      transition={{ duration: 0.3 }}
      className="min-h-screen bg-gray-100 dark:bg-[#111827]"
    >
      {/* HEADER */}
      <div className="bg-gradient-to-br from-red-700 to-red-500 text-white p-8 rounded-b-3xl shadow-xl relative">

        <div className="flex justify-between items-center">
          <div className="flex items-center gap-4">
            <div className="bg-white/20 p-4 rounded-full">
              🎓
            </div>
            <div>
              <p className="text-sm opacity-80">Welcome back,</p>
              <h2 className="text-xl font-bold">{user.name}</h2>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <button
              onClick={() => setDark(!dark)}
              className="bg-white/20 p-2 rounded-full hover:bg-white/30"
            >
              {dark ? <FaSun /> : <FaMoon />}
            </button>
            <div className="relative" ref={notificationRef}>

  <button
    onClick={() => setShowNotifications(!showNotifications)}
    className="relative bg-white/20 p-2 rounded-full hover:bg-white/30 transition"
  >
    <FaBell />

    {absentStudentsToday.length > 0 && (
      <span className="absolute -top-1 -right-1 bg-white text-red-600 text-xs font-bold px-2 py-[2px] rounded-full">
        {absentStudentsToday.length}
      </span>
    )}
  </button>

  {showNotifications && (
    <div className="absolute right-0 mt-3 w-80 
  bg-white/80 backdrop-blur-md 
  dark:bg-[#1F2937]/90 
  shadow-2xl rounded-2xl p-4 z-50 border border-white/40">
      <h3 className="font-semibold text-red-600 mb-3 text-sm">
        Absent Students Today
      </h3>

      <div className="space-y-3 max-h-64 overflow-y-auto">
       {absentStudentsToday.map((student) => (
  <div
    key={student.id}
    onClick={() => {
      setShowNotifications(false);
      navigate(`/student-profile/${student.id}`);
    }}
    className="flex items-start gap-3 p-3 rounded-xl cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-800 transition"
  >
    {/* Profile Icon */}
    <div className="bg-red-100 text-red-600 p-2 rounded-full">
      <FaUserCircle size={22} />
    </div>

    {/* Student Info */}
    <div className="flex-1">
      <p className="font-semibold text-sm text-gray-900 dark:text-white">
        {student.name}
      </p>
      <p className="text-xs text-gray-500">
        Roll: {student.id}
      </p>
      <p className="text-xs text-gray-500">
        Phone: {student.phone}
      </p>
    </div>
  </div>
))}

      </div>
    </div>
  )}

</div>

          </div>
        </div>

        {/* Employee Card */}
        <div className="mt-6 bg-white/20 p-5 rounded-2xl flex justify-between">
          <div>
            <p className="text-sm opacity-80">Employee ID</p>
            <h3 className="font-bold">{user.id}</h3>
          </div>
          <div>
            <p className="text-sm opacity-80">Department</p>
            <h3 className="font-bold">{user.department}</h3>
          </div>
        </div>
      </div>

      {/* CONTENT */}
      <div className="p-6 space-y-6">

        <h3 className="text-lg font-semibold dark:text-white">Quick Access</h3>

        {/* STUDENT DETAILS */}
        <motion.div
          whileHover={{ scale: 1.02 }}
          onClick={() => navigate("/students")}
          className="bg-white dark:bg-[#1F2937] p-5 rounded-2xl shadow-md flex justify-between items-center cursor-pointer"
        >
          <div className="flex items-center gap-4">
            <div className="bg-blue-500 text-white p-4 rounded-xl">
              <FaSearch />
            </div>
            <div>
              <h4 className="font-semibold dark:text-white">Student Details</h4>
              <p className="text-sm text-gray-500">
                Search student information
              </p>
            </div>
          </div>
          <span>›</span>
        </motion.div>

        {/* LOCATION */}
        <motion.div
          whileHover={{ scale: 1.02 }}
          onClick={() => navigate("/location")}
          className="bg-white dark:bg-[#1F2937] p-5 rounded-2xl shadow-md flex justify-between items-center cursor-pointer"
        >
          <div className="flex items-center gap-4">
            <div className="bg-green-500 text-white p-4 rounded-xl">
              <FaMapMarkerAlt />
            </div>
            <div>
              <h4 className="font-semibold dark:text-white">College Location</h4>
              <p className="text-sm text-gray-500">
                View campus location
              </p>
            </div>
          </div>
          <span>›</span>
        </motion.div>

        {/* PROFILE */}
        <motion.div
          whileHover={{ scale: 1.02 }}
          onClick={() => navigate("/profile")}
          className="bg-white dark:bg-[#1F2937] p-5 rounded-2xl shadow-md flex justify-between items-center cursor-pointer"
        >
          <div className="flex items-center gap-4">
            <div className="bg-purple-500 text-white p-4 rounded-xl">
              <FaUser />
            </div>
            <div>
              <h4 className="font-semibold dark:text-white">Profile</h4>
              <p className="text-sm text-gray-500">
                Manage your profile
              </p>
            </div>
          </div>
          <span>›</span>
        </motion.div>

        {/* ANNOUNCEMENT */}
        <div className="bg-red-50 dark:bg-red-900/30 p-5 rounded-2xl border border-red-200 dark:border-red-800">
          <h4 className="font-semibold text-red-600 dark:text-red-400 mb-2">
            🔔 Announcements
          </h4>
          <p className="text-sm dark:text-gray-200">
            Faculty meeting scheduled for tomorrow at 10:00 AM
            in the main conference hall.
          </p>
          <p className="text-sm text-red-600 dark:text-red-400 mt-2 cursor-pointer">
            View all announcements →
          </p>
        </div>

        {/* LOGOUT */}
        <button
          onClick={() => {
            localStorage.removeItem("role");
            navigate("/");
          }}
          className="w-full border border-red-500 text-red-600 p-3 rounded-xl flex justify-center items-center gap-2 hover:bg-red-100 transition"
        >
          <FaSignOutAlt />
          Logout
        </button>
      </div>
    </motion.div>
  );
}
