import {
  FaSearch,
  FaFilter,
  FaFilePdf,
  FaDownload,
  FaEye,
  FaCalendarAlt,
} from "react-icons/fa";

export default function PDFs() {
  const pdfs = [
    {
      id: 1,
      title: "Data Structures - Chapter 5",
      code: "CS201",
      size: "3.2 MB",
      date: "Feb 5, 2026",
      downloads: 45,
    },
    {
      id: 2,
      title: "Operating Systems - Process Management",
      code: "CS202",
      size: "2.8 MB",
      date: "Feb 4, 2026",
      downloads: 38,
    },
    {
      id: 3,
      title: "DBMS - SQL Queries Guide",
      code: "CS203",
      size: "4.1 MB",
      date: "Feb 3, 2026",
      downloads: 52,
    },
    {
      id: 4,
      title: "Web Development - React Basics",
      code: "CS204",
      size: "3.5 MB",
      date: "Feb 2, 2026",
      downloads: 41,
    },
  ];

  return (
    <div>
      {/* HEADER */}
      <h1 className="text-3xl font-bold text-gray-900 mb-2">
        All PDFs
      </h1>
      <p className="text-gray-500 mb-6">
        Browse and download all your course materials
      </p>

      {/* SEARCH + FILTER */}
      <div className="flex gap-4 mb-6">
        <div className="flex items-center bg-white shadow rounded-xl px-4 py-3 flex-1">
          <FaSearch className="text-gray-400 mr-3" />
          <input
            type="text"
            placeholder="Search PDFs..."
            className="w-full outline-none text-sm"
          />
        </div>

        <button className="flex items-center gap-2 bg-white shadow px-5 py-3 rounded-xl text-sm font-medium">
          <FaFilter />
          Filter
        </button>
      </div>

      {/* STATS CARDS */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <StatCard
          icon={<FaFilePdf />}
          number="8"
          label="Total PDFs"
          color="bg-blue-500"
        />
        <StatCard
          icon={<FaDownload />}
          number="24"
          label="Downloaded"
          color="bg-green-500"
        />
        <StatCard
          icon={<FaCalendarAlt />}
          number="3"
          label="This Week"
          color="bg-red-500"
        />
      </div>

      {/* RECENT PDF LIST */}
      <div className="bg-white shadow rounded-2xl p-6">
        <h2 className="text-lg font-semibold mb-6">
          Recent PDFs
        </h2>

        <div className="space-y-4">
          {pdfs.map((pdf) => (
            <div
              key={pdf.id}
              className="flex flex-col sm:flex-row sm:items-center sm:justify-between 
             bg-gray-50 hover:bg-gray-100 transition p-4 sm:p-5 
             rounded-xl gap-4"
>

              <div className="flex items-center gap-4">
                <div className="bg-red-500 text-white p-4 rounded-xl">
                  <FaFilePdf />
                </div>

                <div>
                  <h3 className="font-semibold text-gray-800">
                    {pdf.title}
                  </h3>

                  <p className="text-xs text-red-600 font-medium">
                    {pdf.code}
                  </p>

                  <p className="text-xs text-gray-500 mt-1">
                    {pdf.size} • {pdf.date} • {pdf.downloads} downloads
                  </p>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-2 sm:gap-3 w-full sm:w-auto">
                <button className="w-full sm:w-auto flex items-center justify-center gap-2 bg-gray-200 hover:bg-gray-300 px-4 py-2 rounded-lg text-sm">
                  <FaEye />
                  View
                </button>

                <button className="w-full sm:w-auto flex items-center justify-center gap-2 bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg text-sm">
                  <FaDownload />
                  Download
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* Stats Card Component */
function StatCard({ icon, number, label, color }) {
  return (
    <div className="bg-white shadow rounded-2xl p-6 flex items-center gap-4">
      <div className={`${color} text-white p-4 rounded-xl`}>
        {icon}
      </div>

      <div>
        <h3 className="text-xl font-bold text-gray-800">
          {number}
        </h3>
        <p className="text-sm text-gray-500">
          {label}
        </p>
      </div>
    </div>
  );
}
