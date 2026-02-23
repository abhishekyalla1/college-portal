import { motion } from "framer-motion";
import {
  FaArrowLeft,
  FaMapMarkerAlt,
  FaPhone,
  FaEnvelope,
  FaGlobe,
  FaClock,
  FaPaperPlane,
} from "react-icons/fa";
import { useNavigate } from "react-router-dom";

export default function CollegeLocation() {
  const navigate = useNavigate();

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

        <h2 className="text-2xl font-bold mt-4">College Location</h2>
        <p className="text-sm opacity-90">Find your way to campus</p>
      </div>

      <div className="p-6 space-y-6">

        {/* Map Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white dark:bg-[#1F2937] rounded-2xl shadow-lg overflow-hidden"
        >
          <div className="h-52 bg-gray-200 dark:bg-gray-700 flex items-center justify-center relative">
            <div className="absolute inset-0 opacity-20 bg-grid-pattern"></div>

            <div className="bg-primary text-white p-5 rounded-full shadow-xl">
              <FaMapMarkerAlt size={24} />
            </div>
          </div>

          <div className="p-6 text-center">
            <h3 className="text-lg  dark:text-white font-semibold">
              Aditya Degree College
            </h3>
            <p className="text-sm text-gray-500">
              Kakinada, Andhra Pradesh
            </p>

            <button
              className="mt-5 w-full bg-primary hover:bg-red-700 text-white p-3 rounded-xl flex items-center justify-center gap-2 transition"
              onClick={() =>
                window.open(
                  "https://www.google.com/maps/search/?api=1&query=Aditya+Degree+College+Kakinada",
                  "_blank"
                )
              }
            >
              <FaPaperPlane />
              Open in Google Maps
            </button>
          </div>
        </motion.div>

        {/* Address Card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white dark:bg-[#1F2937] p-6 rounded-2xl shadow-md"
        >
          <div className="flex items-center gap-3 mb-3">
            <div className="bg-red-100 text-red-600 p-3 rounded-xl">
              <FaMapMarkerAlt />
            </div>
            <h4 className="font-semibold dark:text-white">Address</h4>
          </div>

          <p className="text-sm text-gray-600 dark:text-gray-400">
            Aditya Degree College, Suryaraopeta,
            <br />
            Kakinada, Andhra Pradesh 533003
          </p>
        </motion.div>

        {/* Contact Information */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white dark:bg-[#1F2937] p-6 rounded-2xl shadow-md"
        >
          <h4 className="font-semibold mb-4 dark:text-white">Contact Information</h4>

          <div className="space-y-4 text-sm">

            <div className="flex items-center gap-3">
              <div className="bg-blue-100 text-blue-600 p-3 rounded-xl">
                <FaPhone />
              </div>
              <div>
                <p className="text-gray-500">Phone</p>
                <p className="font-medium dark:text-gray-400">+91 884-228-8888</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="bg-green-100 text-green-600 p-3 rounded-xl">
                <FaEnvelope />
              </div>
              <div>
                <p className="text-gray-500">Email</p>
                <p className="font-medium dark:text-gray-400">info@adityacollege.edu</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="bg-purple-100 text-purple-600 p-3 rounded-xl">
                <FaGlobe />
              </div>
              <div>
                <p className="text-gray-500">Website</p>
                <p className="font-medium dark:text-gray-400">www.adityacollege.edu</p>
              </div>
            </div>

          </div>
        </motion.div>

        {/* Office Hours */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-red-50 dark:bg-red-900/30 p-6 rounded-2xl border border-red-200 dark:border-red-800"
        >
          <div className="flex items-center gap-3 mb-3">
            <FaClock className="text-red-600" />
            <h4 className="font-semibold dark:text-white">Office Hours</h4>
          </div>

          <p className="text-sm dark:text-gray-400">
            Monday – Friday: 9:00 AM – 5:00 PM
            <br />
            Saturday: 9:00 AM – 1:00 PM
          </p>
        </motion.div>

      </div>
    </div>
  );
}
