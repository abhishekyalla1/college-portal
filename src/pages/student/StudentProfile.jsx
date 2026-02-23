import {
  FaEnvelope,
  FaPhone,
  FaCalendarAlt,
  FaUserGraduate,
  FaFilePdf,
  FaDownload,
  FaGraduationCap,
  FaAward,
  FaEdit,
} from "react-icons/fa";

export default function StudentProfile() {
  const student = {
    name: "Rajesh Kumar",
    roll: "11223452121111",
    email: "student@adityacollege.edu",
    phone: "+91 98765 43210",
    dob: "Jan 15, 2004",
    enrollDate: "Aug 1, 2023",
    degree: "B.Sc Computer Science",
    semester: "4th Semester",
    year: "2024-2025",
  };

  return (
    <div className="min-h-screen bg-[#f5f1ef] px-4 sm:px-6 lg:px-10 py-6 sm:py-10">
      <div className="max-w-6xl mx-auto">

        {/* TITLE */}
        <h1 className="text-3xl font-bold text-gray-800">
          My Profile
        </h1>
        <p className="text-gray-500 mb-10">
          View and manage your account information
        </p>

        {/* TOP SECTION */}
        <div className="grid xl:grid-cols-2 gap-10">

          {/* PROFILE CARD */}
          <div className="bg-[#f1ecea] rounded-3xl shadow-lg p-6 sm:p-10 text-center w-full">

            <div className="w-28 h-28 sm:w-40 sm:h-40 mx-auto rounded-full bg-red-600 flex items-center justify-center text-white text-5xl font-bold shadow-md">
              {student.name.split(" ").map(n => n[0]).join("")}
            </div>

            <h2 className="mt-6 text-xl font-semibold">
              {student.name}
            </h2>

            <p className="text-red-600 font-medium">
              {student.roll}
            </p>

            <button className="mt-8 w-full bg-red-600 hover:bg-red-700 text-white py-3 rounded-xl flex items-center justify-center gap-2 shadow-md transition">
              <FaEdit />
              Edit Profile
            </button>
          </div>

          {/* RIGHT SIDE */}
          <div className="space-y-8">

            {/* PERSONAL INFO */}
            <div className="bg-[#f1ecea] rounded-3xl shadow-lg p-5 sm:p-8">
              <h3 className="text-lg font-semibold mb-6">
                Personal Information
              </h3>

              <div className="grid sm:grid-cols-2 gap-6">
                <InfoItem icon={<FaEnvelope />} bg="bg-blue-500" label="Email" value={student.email} />
                <InfoItem icon={<FaPhone />} bg="bg-green-500" label="Phone" value={student.phone} />
                <InfoItem icon={<FaCalendarAlt />} bg="bg-purple-500" label="Date of Birth" value={student.dob} />
                <InfoItem icon={<FaCalendarAlt />} bg="bg-orange-500" label="Enrollment Date" value={student.enrollDate} />
              </div>
            </div>

            {/* ACADEMIC INFO */}
            <div className="bg-[#f1ecea] rounded-3xl shadow-lg p-8">
              <h3 className="text-lg font-semibold mb-6">
                Academic Information
              </h3>

              <div className="grid sm:grid-cols-3 gap-6">
                <MiniCard icon={<FaGraduationCap />} title="Degree Group" value={student.degree} bg="bg-red-100" />
                <MiniCard icon={<FaCalendarAlt />} title="Current Semester" value={student.semester} bg="bg-blue-100" />
                <MiniCard icon={<FaUserGraduate />} title="Academic Year" value={student.year} bg="bg-purple-100" />
              </div>
            </div>

          </div>
        </div>

        {/* STATS */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 mt-12">
          <StatCard icon={<FaFilePdf />} bg="bg-blue-600" number="24" label="Total PDFs" />
          <StatCard icon={<FaDownload />} bg="bg-green-600" number="156" label="Downloads" />
          <StatCard icon={<FaGraduationCap />} bg="bg-purple-600" number="6" label="Subjects" />
          <StatCard icon={<FaAward />} bg="bg-orange-500" number="8" label="Achievements" />
        </div>

      </div>
    </div>
  );
}

/* COMPONENTS */

function InfoItem({ icon, bg, label, value }) {
  return (
    <div className="flex items-center gap-4">
      <div className={`${bg} text-white p-3 rounded-xl`}>
        {icon}
      </div>
      <div>
        <p className="text-gray-500 text-sm">{label}</p>
        <p className="font-semibold">{value}</p>
      </div>
    </div>
  );
}

function MiniCard({ icon, title, value, bg }) {
  return (
    <div className={`${bg} p-6 rounded-2xl`}>
      <div className="text-red-600 text-xl mb-3">
        {icon}
      </div>
      <p className="text-sm text-gray-500">{title}</p>
      <p className="font-semibold">{value}</p>
    </div>
  );
}

function StatCard({ icon, bg, number, label }) {
  return (
    <div className="bg-white rounded-2xl shadow-lg p-8 text-center">
      <div className={`${bg} text-white w-14 h-14 flex items-center justify-center rounded-2xl mx-auto mb-4`}>
        {icon}
      </div>
      <h3 className="text-3xl font-bold">{number}</h3>
      <p className="text-gray-500 text-sm">{label}</p>
    </div>
  );
}
