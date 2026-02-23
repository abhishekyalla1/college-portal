import { motion } from "framer-motion";
import {
  FaArrowLeft,
  FaUserCircle,
  FaEnvelope,
  FaPhone,
  FaIdBadge,
  FaSave,
} from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { useParams } from "react-router-dom";


export default function Profile() {
  const navigate = useNavigate();
  const role = localStorage.getItem("role");

  const isFaculty = role === "faculty";

  const [profile, setProfile] = useState(
    isFaculty
      ? {
          name: "Dr. Ramesh Kumar",
          id: "EMP001",
          department: "Computer Science",
          email: "ramesh.kumar@adityacollege.edu",
          phone: "+91 9876543210",
        }
      : {
          name: "Prasad Venkata Sai",
          id: "21CS101",
          department: "B.Sc Computer Science",
          email: "prasad@student.adityacollege.edu",
          phone: "+91 9123456780",
        }
  );

  const handleChange = (e) => {
    setProfile({ ...profile, [e.target.name]: e.target.value });
  };

  const handleSave = () => {
    alert("Profile Updated Successfully!");
  };

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-[#111827]">

      {/* Header */}
      <div className="bg-gradient-to-br from-red-700 to-red-500 text-white p-6 rounded-b-3xl shadow-lg">
        <div
          className="flex items-center gap-2 cursor-pointer"
          onClick={() => navigate("/dashboard")}
        >
          <FaArrowLeft />
          <span>Back to Dashboard</span>
        </div>

        <h2 className="text-2xl font-bold mt-4">Profile</h2>
        <p className="text-sm opacity-90">
          Manage your account information
        </p>
      </div>

      <div className="p-6 space-y-6">

        {/* Avatar Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white dark:bg-[#1F2937] p-6 rounded-2xl shadow-lg text-center"
        >
          <div className="flex justify-center">
            <div className="bg-red-100 text-red-600 p-6 rounded-full shadow-md">
              <FaUserCircle size={60} />
            </div>
          </div>

          <h3 className="mt-4 text-lg dark:text-white font-semibold">{profile.name}</h3>
          <p className="text-sm text-gray-500">
            {isFaculty ? "Faculty Member" : "Student"}
          </p>
        </motion.div>

        {/* Editable Form Card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white dark:bg-[#1F2937] p-6 rounded-2xl shadow-md space-y-5"
        >

          {/* Name */}
          <div>
            <label className="text-sm dark:text-white font-medium">Full Name</label>
            <input
              name="name"
              value={profile.name}
              onChange={handleChange}
              className="w-full mt-2 p-3 rounded-xl bg-gray-100 dark:bg-gray-700 focus:ring-2 focus:ring-primary outline-none"
            />
          </div>

          {/* ID */}
          <div>
            <label className="text-sm font-medium dark:text-white">
              {isFaculty ? "Employee ID" : "Roll Number"}
            </label>
            <div className="flex items-center gap-3 mt-2">
              <FaIdBadge className="text-gray-500" />
              <input
                name="id"
                value={profile.id}
                onChange={handleChange}
                className="w-full p-3 rounded-xl bg-gray-100 dark:bg-gray-700 focus:ring-2 focus:ring-primary outline-none"
              />
            </div>
          </div>

          {/* Department */}
          <div>
            <label className="text-sm font-medium dark:text-white">Department</label>
            <input
              name="department"
              value={profile.department}
              onChange={handleChange}
              className="w-full mt-2 p-3 rounded-xl bg-gray-100 dark:bg-gray-700 focus:ring-2 focus:ring-primary outline-none"
            />
          </div>

          {/* Email */}
          <div>
            <label className="text-sm font-medium dark:text-white">Email</label>
            <div className="flex items-center gap-3 mt-2">
              <FaEnvelope className="text-gray-500" />
              <input
                name="email"
                value={profile.email}
                onChange={handleChange}
                className="w-full p-3 rounded-xl bg-gray-100 dark:bg-gray-700 focus:ring-2 focus:ring-primary outline-none"
              />
            </div>
          </div>

          {/* Phone */}
          <div>
            <label className="text-sm  dark:text-white font-medium">Phone</label>
            <div className="flex items-center gap-3 mt-2">
              <FaPhone className="text-gray-500" />
              <input
                name="phone"
                value={profile.phone}
                onChange={handleChange}
                className="w-full p-3 rounded-xl bg-gray-100 dark:bg-gray-700 focus:ring-2 focus:ring-primary outline-none"
              />
            </div>
          </div>

          {/* Save Button */}
          <button
            onClick={handleSave}
            className="w-full bg-primary hover:bg-red-700 text-white p-3 rounded-xl font-semibold flex justify-center items-center gap-2 transition shadow-lg"
          >
            <FaSave />
            Save Changes
          </button>

        </motion.div>
      </div>
    </div>
  );
}
