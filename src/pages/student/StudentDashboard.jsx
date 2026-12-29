import { Link } from "react-router-dom";
import { notes } from "../../data/notes";
import {
  FaGraduationCap,
  FaBookOpen,
  FaFilePdf,
  FaBell,

  FaCalendarAlt,
} from "react-icons/fa";

export default function StudentDashboard() {
  return (
    <div className="space-y-8">

      {/* Welcome Section */}
      <div>
        <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-800">
          Welcome back, Rajesh! 👋
        </h1>
        <p className="text-gray-500 mt-2">
          Here's what's happening with your studies today.
        </p>
      </div>

      {/* Top Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">

        {/* My Group */}
        <div className="bg-white p-6 rounded-2xl shadow-sm hover:shadow-md transition">
          <div className="bg-red-500 text-white w-12 h-12 flex items-center justify-center rounded-xl mb-4 shadow">
            <FaGraduationCap />
          </div>
          <h3 className="font-semibold text-lg">My Group</h3>
          <p className="text-gray-500 text-sm">B.Sc Computer Science</p>
        </div>

        {/* My Subjects */}
        <div className="bg-white p-6 rounded-2xl shadow-sm hover:shadow-md transition">
          <div className="bg-orange-500 text-white w-12 h-12 flex items-center justify-center rounded-xl mb-4 shadow">
            <FaBookOpen />
          </div>
          <h3 className="font-semibold text-lg">My Subjects</h3>
          <p className="text-gray-500 text-sm">6 Active Subjects</p>
        </div>

        {/* Notes & PDFs */}
        <div className="bg-white p-6 rounded-2xl shadow-sm hover:shadow-md transition">
          <div className="bg-pink-500 text-white w-12 h-12 flex items-center justify-center rounded-xl mb-4 shadow">
            <FaFilePdf />
          </div>
          <h3 className="font-semibold text-lg">Notes & PDFs</h3>
          <p className="text-gray-500 text-sm"><Link className="underline" to="/student/pdfs">Browse {notes.length} practice sheets</Link></p>
        </div>

        {/* Notifications */}
        <div className="bg-white p-6 rounded-2xl shadow-sm hover:shadow-md transition">
          <div className="bg-rose-500 text-white w-12 h-12 flex items-center justify-center rounded-xl mb-4 shadow">
            <FaBell />
          </div>
          <h3 className="font-semibold text-lg">Notifications</h3>
          <p className="text-gray-500 text-sm">3 New Updates</p>
        </div>

      </div>

      {/* Middle Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">

        <div className="lg:col-span-2 bg-white p-6 rounded-2xl shadow-sm">
          <h2 className="text-xl font-semibold mb-4">Study shortcuts</h2>
          {notes.map(n => (
            <Link key={n.id} to={"/student/pdfs?q="+encodeURIComponent(n.title)}
              className="block border-t py-3 text-gray-800 hover:underline">
              {n.title} <span className="text-sm text-gray-500"> · {n.subject}</span>
            </Link>
          ))}
        </div>

        {/* Upcoming */}
        <div className="bg-white p-6 rounded-2xl shadow-sm">
          <div className="flex items-center gap-3 mb-6">
            <FaCalendarAlt className="text-red-500" />
            <h2 className="text-xl font-semibold">Upcoming</h2>
          </div>

          <div className="space-y-4">

            <div className="bg-red-50 border border-red-100 p-4 rounded-xl">
              <p className="font-semibold">Assignment Submission</p>
              <p className="text-sm text-gray-500">Web Development</p>
              <p className="text-sm text-red-500 mt-2">
                Feb 10, 2026
              </p>
            </div>

            <div className="bg-red-50 border border-red-100 p-4 rounded-xl">
              <p className="font-semibold">Mid-Term Exam</p>
              <p className="text-sm text-gray-500">Data Structures</p>
              <p className="text-sm text-red-500 mt-2">
                Feb 15, 2026
              </p>
            </div>

          </div>
        </div>

      </div>

      {/* Progress Section */}
      <div className="bg-white p-8 rounded-2xl shadow-sm">
        <h2 className="text-xl font-semibold mb-6">Your Progress</h2>

        <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-6 text-center">
          <div>
            <Link className="text-red-700 underline" to="/student/pdfs?saved=1">View saved notes</Link>
            <p className="text-gray-500">On this browser</p>
          </div>
          <div>
            <p className="text-4xl font-bold text-orange-500">6</p>
            <p className="text-gray-500">Active Subjects</p>
          </div>
          <div>
            <p className="text-4xl font-bold text-pink-500">85%</p>
            <p className="text-gray-500">Completion Rate</p>
          </div>
          <div>
            <p className="text-4xl font-bold text-red-600">12</p>
            <p className="text-gray-500">Hours Studied</p>
          </div>
        </div>
      </div>

    </div>
  );
}
