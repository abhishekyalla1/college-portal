import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { FaArrowLeft, FaUserCircle, FaPhone, FaEnvelope } from "react-icons/fa";
import { FiChevronRight } from "react-icons/fi";

export default function StudentDetails() {
  const navigate = useNavigate();

  const students = [
    {
      id: "21CS101",
      name: "Prasad Venkata Sai",
      course: "B.Sc Computer Science",
      year: "3rd Year",
      section: "A",
      attendance: 92,
      phone: "+91 9876543210",
      email: "prasad.sai@student.adityacollege.edu",
    },
    {
      id: "21CS102",
      name: "Lakshmi Devi",
      course: "B.Sc Computer Science",
      year: "3rd Year",
      section: "A",
      attendance: 88,
      phone: "+91 9123456780",
      email: "lakshmi@student.adityacollege.edu",
    },
    {
      id: "21CS103",
      name: "Ravi Kumar",
      course: "B.Sc Computer Science",
      year: "3rd Year",
      section: "B",
      attendance: 85,
      phone: "+91 9988776655",
      email: "ravi@student.adityacollege.edu",
    },
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="min-h-screen bg-gray-100 dark:bg-[#111827]"
    >
      {/* Header */}
      <div className="bg-gradient-to-br from-red-700 to-red-500 text-white p-6 rounded-b-3xl shadow-lg">
        <div
          className="flex items-center gap-2 cursor-pointer"
          onClick={() => navigate("/dashboard")}
        >
          <FaArrowLeft />
          <span>Back to Dashboard</span>
        </div>

        <h2 className="text-2xl font-bold mt-4">
          Student Details
        </h2>
      </div>

      <div className="p-6 space-y-6">

        {students.map((student) => (
          <div
            key={student.id}
            className="bg-white dark:bg-[#1F2937] p-6 rounded-2xl shadow-lg"
          >
            {/* Top Section */}
            <div className="flex justify-between items-start">

              <div className="flex gap-4">
                <div className="bg-red-100 text-red-600 p-4 rounded-full">
                  <FaUserCircle size={28} />
                </div>

                <div>
                  <h3 className="text-lg  dark:text-white font-semibold">
                    {student.name}
                  </h3>
                  <p className="text-sm text-gray-500">
                    {student.id}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs font-semibold">
                  {student.attendance}%
                </span>

                {/* Arrow Button */}
                <button
                  onClick={() =>
                    navigate(`/student-profile/${student.id}`)
                  }
                  className="text-gray-500 hover:text-primary transition"
                >
                  <FiChevronRight size={22} />
                </button>
              </div>
            </div>

            {/* Middle Section */}
            <div className="grid grid-cols-2 gap-4 mt-6 text-sm">
              <div>
                <p className="text-gray-500">Course</p>
                <p className="font-medium dark:text-white">{student.course}</p>
              </div>
              <div>
                <p className="text-gray-500">Year</p>
                <p className="font-medium dark:text-white">{student.year}</p>
              </div>
              <div>
                <p className="text-gray-500">Section</p>
                <p className="font-medium dark:text-white">{student.section}</p>
              </div>
            </div>

            <hr className="my-6 border-gray-200 dark:border-gray-700" />

            {/* Bottom Section */}
            <div className="space-y-3 text-sm">
              <div className="flex items-center gap-3">
                <FaPhone className="text-gray-500 " />
                <span className="dark:text-white">{student.phone}</span>
              </div>

              <div className="flex items-center gap-3">
                <FaEnvelope className="text-gray-500" />
                <span className="dark:text-white">{student.email}</span>
              </div>
            </div>
          </div>
        ))}

      </div>
    </motion.div>
  );
}
