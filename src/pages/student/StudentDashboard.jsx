import {
  FaGraduationCap,
  FaBookOpen,
  FaFilePdf,
  FaBell,
  FaDownload,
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

        {/* Recent PDFs */}
        <div className="bg-white p-6 rounded-2xl shadow-sm hover:shadow-md transition">
          <div className="bg-pink-500 text-white w-12 h-12 flex items-center justify-center rounded-xl mb-4 shadow">
            <FaFilePdf />
          </div>
          <h3 className="font-semibold text-lg">Recent PDFs</h3>
          <p className="text-gray-500 text-sm">12 Documents</p>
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

        {/* Recent Activity */}
        <div className="col-span-2 bg-white p-6 rounded-2xl shadow-sm">
          <div className="flex items-center gap-3 mb-6">
            <FaFilePdf className="text-red-500" />
            <h2 className="text-xl font-semibold">Recent Activity</h2>
          </div>

          <div className="space-y-4">

            <div className="lg:col-span-2 bg-white p-4 sm:p-6 rounded-2xl shadow-sm">
              <div className="flex items-center gap-4">
                <div className="bg-red-500 text-white w-10 h-10 flex items-center justify-center rounded-lg">
                  <FaDownload />
                </div>
                <div>
                  <p className="font-medium">Chapter 5.pdf</p>
                  <p className="text-sm text-gray-500">
                    Data Structures • Downloaded
                  </p>
                </div>
              </div>
              <span className="text-sm text-gray-400">2 hours ago</span>
            </div>

            <div className="flex items-center justify-between bg-gray-50 p-4 rounded-xl">
              <div className="flex items-center gap-4">
                <div className="bg-red-500 text-white w-10 h-10 flex items-center justify-center rounded-lg">
                  <FaDownload />
                </div>
                <div>
                  <p className="font-medium">Process Management.pdf</p>
                  <p className="text-sm text-gray-500">
                    Operating Systems • Viewed
                  </p>
                </div>
              </div>
              <span className="text-sm text-gray-400">5 hours ago</span>
            </div>

            <div className="flex items-center justify-between bg-gray-50 p-4 rounded-xl">
              <div className="flex items-center gap-4">
                <div className="bg-red-500 text-white w-10 h-10 flex items-center justify-center rounded-lg">
                  <FaDownload />
                </div>
                <div>
                  <p className="font-medium">SQL Queries.pdf</p>
                  <p className="text-sm text-gray-500">
                    DBMS • Downloaded
                  </p>
                </div>
              </div>
              <span className="text-sm text-gray-400">1 day ago</span>
            </div>

          </div>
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
            <p className="text-4xl font-bold text-red-500">24</p>
            <p className="text-gray-500">PDFs Downloaded</p>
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
