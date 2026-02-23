import { motion } from "framer-motion";
import {
  FaUsers,
  FaClock,
  FaDesktop,
  FaDatabase,
  FaBuilding,
  FaBookOpen,
} from "react-icons/fa";

export default function DegreeGroups() {
  const groups = [
    {
      title: "B.Sc Computer Science",
      description:
        "Study programming, algorithms, and software development",
      students: 120,
      duration: "3 Years",
      icon: <FaDesktop />,
      gradient: "from-blue-500 to-cyan-500",
    },
    {
      title: "B.Sc Data Science",
      description:
        "Learn data analysis, machine learning, and AI",
      students: 85,
      duration: "3 Years",
      icon: <FaDatabase />,
      gradient: "from-purple-500 to-pink-500",
    },
    {
      title: "B.Com",
      description:
        "Master commerce, accounting, and business studies",
      students: 150,
      duration: "3 Years",
      icon: <FaBuilding />,
      gradient: "from-green-500 to-emerald-500",
    },
    {
      title: "B.A",
      description:
        "Explore arts, humanities, and social sciences",
      students: 95,
      duration: "3 Years",
      icon: <FaBookOpen />,
      gradient: "from-orange-500 to-red-500",
    },
  ];

  return (
    <div>
      {/* Title */}
      <h1 className="text-3xl font-bold text-gray-800 mb-2">
        Degree Groups
      </h1>
      <p className="text-gray-500 mb-10">
        Select your degree program to access course materials and resources
      </p>

      {/* Grid */}
      <div className="grid md:grid-cols-2 gap-8">
        {groups.map((group, index) => (
          <motion.div
            key={index}
            whileHover={{ y: -4 }}
            className="bg-white/70 backdrop-blur-sm p-8 rounded-3xl shadow-[0_10px_30px_rgba(0,0,0,0.05)] transition"
          >
            <div className="flex items-start gap-6">
              {/* Icon Box */}
              <div
                className={`w-16 h-16 flex items-center justify-center rounded-2xl text-white text-2xl shadow-lg bg-gradient-to-br ${group.gradient}`}
              >
                {group.icon}
              </div>

              {/* Content */}
              <div>
                <h2 className="text-xl font-semibold text-gray-800 mb-2">
                  {group.title}
                </h2>

                <p className="text-gray-500 mb-4 max-w-md">
                  {group.description}
                </p>

                {/* Meta */}
                <div className="flex items-center gap-6 text-sm text-gray-500 mb-4">
                  <span className="flex items-center gap-2 text-red-500">
                    <FaUsers /> {group.students} Students
                  </span>

                  <span className="flex items-center gap-2 text-red-500">
                    <FaClock /> {group.duration}
                  </span>
                </div>

                <button className="text-red-600 font-semibold hover:underline">
                  View Subjects →
                </button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Bottom Help Card */}
      <div className="mt-12 bg-white/70 backdrop-blur-sm p-8 rounded-3xl shadow-[0_10px_30px_rgba(0,0,0,0.05)] flex gap-6 items-start">
        <div className="w-14 h-14 bg-gradient-to-br from-red-500 to-red-600 rounded-2xl flex items-center justify-center text-white text-xl shadow-md">
          <FaBookOpen />
        </div>

        <div>
          <h3 className="text-lg font-semibold mb-2">
            Need Help Choosing?
          </h3>
          <p className="text-gray-500 text-sm max-w-3xl">
            Each degree program offers unique learning opportunities. Select your enrolled
            program to access course materials, lecture notes, and study resources.
            For admission inquiries, contact the admissions office.
          </p>
        </div>
      </div>
    </div>
  );
}
