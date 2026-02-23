import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FaArrowLeft,
  FaBookOpen,
  FaFlask,
  FaFilePdf,
} from "react-icons/fa";
import { subjectData } from "../../data/sub";


export default function Subjects() {
  const [selectedYear, setSelectedYear] = useState(null);
  const [selectedSemester, setSelectedSemester] = useState(null);
  const [loading, setLoading] = useState(false);

  const yearSemesters = {
    "1": ["1-1", "1-2"],
    "2": ["2-1", "2-2"],
    "3": ["3-1", "3-2"],
  };

  
  const handleSemesterClick = (sem) => {
    setLoading(true);
    setSelectedSemester(null);

    setTimeout(() => {
      setSelectedSemester(sem);
      setLoading(false);
    }, 600);
  };

  return (
    <div className="px-4 sm:px-6 lg:px-10 py-8 sm:py-10 bg-[#f5f1ef] min-h-screen">
      <div className="max-w-6xl mx-auto">

        <motion.div
  initial={{ opacity: 0, y: -20 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.6 }}
  className="text-center mb-12"
>
  <div className="flex justify-center items-center gap-3">
    <motion.div
      animate={{ rotate: [0, -10, 10, -10, 0] }}
      transition={{ duration: 1.5, repeat: Infinity, repeatDelay: 3 }}
      className="bg-red-100 text-red-600 w-12 h-12 rounded-2xl flex items-center justify-center text-xl"
    >
      <FaBookOpen />
    </motion.div>

    <h1 className="text-4xl font-bold text-gray-800">
      Subjects
    </h1>
  </div>

  <p className="text-gray-500 mt-3">
    View subjects based on your year and semester
  </p>

  {/* Animated underline */}
  <motion.div
    initial={{ width: 0 }}
    animate={{ width: "120px" }}
    transition={{ duration: 0.8 }}
    className="h-1 bg-red-600 mx-auto mt-4 rounded-full"
  />
</motion.div>


        {/* YEAR SELECTION */}
        {!selectedYear && (
          <div className="mb-12">
            <h2 className="text-lg font-semibold mb-6">
              Select Your Year
            </h2>

            <div className="flex flex-wrap justify-center gap-4 sm:gap-6">
              {["1", "2", "3"].map((year) => (
                <motion.button
                  key={year}
                  whileHover={{ scale: 1.05 }}
                  onClick={() => setSelectedYear(year)}
                  className="px-8 py-4 bg-white rounded-2xl shadow-md hover:bg-red-600 hover:text-white transition text-lg font-medium"
                >
                  {year} Year
                </motion.button>
              ))}
            </div>
          </div>
        )}

        {/* SEMESTER SELECTION */}
        {selectedYear && (
          <div className="mb-10">

            <button
              onClick={() => {
                setSelectedYear(null);
                setSelectedSemester(null);
              }}
              className="flex items-center gap-2 text-red-600 mb-6"
            >
              <FaArrowLeft />
              Change Year
            </button>

            <h2 className="text-lg font-semibold mb-6">
              Select Semester
            </h2>

            <div className="flex flex-wrap gap-3 sm:gap-4">
              {yearSemesters[selectedYear].map((sem) => (
                <button
                  key={sem}
                  onClick={() => handleSemesterClick(sem)}
                  className={`px-6 py-3 rounded-xl transition
                    ${
                      selectedSemester === sem
                        ? "bg-red-600 text-white shadow-md"
                        : "bg-white shadow hover:bg-gray-100"
                    }
                  `}
                >
                  {sem}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* LOADING */}
        {loading && (
          <div className="flex justify-center mt-10">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ repeat: Infinity, duration: 1 }}
              className="w-10 h-10 border-4 border-red-500 border-t-transparent rounded-full"
            />
          </div>
        )}

        {/* SUBJECT DISPLAY */}
        <AnimatePresence mode="wait">
          {selectedSemester &&
            subjectData[selectedSemester] &&
            !loading && (
              <motion.div
                key={selectedSemester}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.4 }}
                className="mt-8 space-y-10"
              >

                {/* THEORY SECTION */}
                <div>
                  <h2 className="text-xl font-semibold mb-6 flex items-center gap-2">
                    <FaBookOpen className="text-red-600" />
                    Theory Subjects
                  </h2>

                  <div className="grid md:grid-cols-3 gap-6">
                    {subjectData[selectedSemester].theory.map(
                      (subject, index) => (
                        <SubjectCard
                          key={index}
                          subject={subject}
                          type="theory"
                        />
                      )
                    )}
                  </div>
                </div>

                {/* LAB SECTION */}
                <div>
                  <h2 className="text-xl font-semibold mb-6 flex items-center gap-2">
                    <FaFlask className="text-blue-600" />
                    Lab Subjects
                  </h2>

                  <div className="grid md:grid-cols-3 gap-6">
                    {subjectData[selectedSemester].labs.map(
                      (subject, index) => (
                        <SubjectCard
                          key={index}
                          subject={subject}
                          type="lab"
                        />
                      )
                    )}
                  </div>
                </div>

              </motion.div>
            )}
        </AnimatePresence>

      </div>
    </div>
  );
}

/* SUBJECT CARD COMPONENT */
function SubjectCard({ subject, type }) {
  return (
    <motion.div
      whileHover={{ scale: 1.05 }}
      className="bg-white rounded-2xl shadow-md p-6"
    >
      <h3 className="font-semibold text-lg">{subject}</h3>
      <p className="text-gray-500 text-sm mt-1 capitalize">
        {type} Subject
      </p>

      <button className="mt-4 flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg text-sm">
        <FaFilePdf />
        View PDF
      </button>
    </motion.div>
  );
}
