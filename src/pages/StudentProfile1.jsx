import { motion } from "framer-motion";
import { useState } from "react";

import { useNavigate } from "react-router-dom";
import { useParams } from "react-router-dom";
import { 
  FaArrowLeft, 
  FaCalendarCheck, 
  FaClipboardList 
} from "react-icons/fa";



export default function StudentProfile() {
  const navigate = useNavigate();
  const { id } = useParams();
  const [showAttendance, setShowAttendance] = useState(false);
  const [showExams, setShowExams] = useState(false);
 
  const attendancePercentage = 83;
  

  const attendanceDays = [
    "Present", "Present", "Absent", "Present", "Present",
    "Present", "Absent", "Present", "Present", "Present",
    "Present", "Present", "Absent", "Present", "Present",
  ];
const totalExams = 15;
const examsAttended = 13;

const examResults = Array.from({ length: totalExams }, (_, i) => {
  const attended = i < examsAttended;

  return {
    exam: `Weekend Test ${i + 1}`,
    attended,
    marks: attended ? Math.floor(Math.random() * 40) + 60 : null,
  };
});

  
  const students = [
  {
    id: "21CS101",
    name: "Prasad Venkata Sai",
    year: "3rd Year",
    attendance: 83,
  },
  {
    id: "21CS102",
    name: "Lakshmi Devi",
    year: "3rd Year",
    attendance: 88,
  },
  {
    id: "21CS103",
    name: "Ravi Kumar",
    year: "3rd Year",
    attendance: 85,
  },
];

const student = students.find((s) => s.id === id);


  return (
    <motion.div
      initial={{ opacity: 0, x: 40 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -40 }}
      className="min-h-screen bg-gray-100 dark:bg-[#111827]"
    >
      {/* Header */}
      <div className="bg-gradient-to-br from-red-700 to-red-500 text-white p-6 rounded-b-3xl shadow-lg">
        <div
          className="flex items-center gap-2 cursor-pointer"
          onClick={() => navigate(-1)}
        >
          <FaArrowLeft />
          <span>Back</span>
        </div>

        <h2 className="text-2xl font-bold mt-4">
         {student?.name}
        </h2>
        <p>{student?.id} • {student?.year}</p>
      </div>

      <div className="p-6 space-y-6">

        {/* Attendance Card */}
        <div className="bg-white dark:bg-[#1F2937] p-6 rounded-2xl shadow">
          <h3 className="font-semibold text-lg mb-3 flex items-center  dark:text-white gap-2">
  <FaCalendarCheck className="text-green-600 " />
  Attendance
</h3>


          <div className="flex justify-between items-center">
            <span className="text-3xl font-bold text-green-600">
              {student?.attendance}%
            </span>

            <button
              onClick={() => setShowAttendance(!showAttendance)}
              className="text-primary font-semibold text-sm"
            >
              {showAttendance ? "Hide" : "View More"}
            </button>
          </div>

          {showAttendance && (
            <div className="mt-4 grid grid-cols-5 gap-2 text-xs">
              {attendanceDays.map((day, index) => (
                <div
                  key={index}
                  className={`p-2 rounded-lg text-center ${
                    day === "Present"
                      ? "bg-green-100 text-green-700"
                      : "bg-red-100 text-red-700"
                  }`}
                >
                  Day {index + 1}
                  <br />
                  {day}
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Exams Card */}
        <div className="bg-white dark:bg-[#1F2937] p-6 rounded-2xl shadow">
          <h3 className="font-semibold  dark:text-white text-lg mb-3 flex items-center gap-2">
  <FaClipboardList className="text-blue-600" />
  Exams Attended
</h3>


          <div className="flex justify-between items-center">
            <span className="text-lg dark:text-white font-semibold">
              {examsAttended} / {totalExams}
            </span>

            <button
              onClick={() => setShowExams(!showExams)}
              className="text-primary font-semibold text-sm"
            >
              {showExams ? "Hide" : "View More"}
            </button>
          </div>

          {showExams && (
            <div className="mt-4 space-y-2">
              {examResults.map((exam, index) => (
  <div
    key={index}
    className="flex justify-between bg-gray-100 dark:bg-gray-700 dark:text-white p-3 rounded-lg text-sm"
  >
    <span>{exam.exam}</span>

    {exam.attended ? (
      <span className="font-semibold text-green-600">
        {exam.marks} / 100
      </span>
    ) : (
      <span className="font-semibold text-red-500">
        ❌ Absent
      </span>
    )}
  </div>
))}

            </div>
          )}
        </div>

      </div>
    </motion.div>
  );
}  