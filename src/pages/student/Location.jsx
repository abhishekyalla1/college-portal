import {
  FaMapMarkerAlt,
  FaPhone,
  FaEnvelope,
  FaClock,
  FaPaperPlane,
} from "react-icons/fa";

export default function Location() {
  return (
    <div className="px-6 py-10 bg-[#f5f1ef] min-h-screen">
      <div className="max-w-6xl mx-auto">

        {/* TITLE */}
        <h1 className="text-3xl font-bold text-gray-800">
          Location & Contact
        </h1>
        <p className="text-gray-500 mb-10">
          Find us on campus or get in touch
        </p>

        {/* BIG MAP CARD */}
        <div className="bg-[#e9d3c3] rounded-3xl shadow-lg h-[350px] flex items-center justify-center text-center relative">

          <div>
            <div className="bg-red-600 w-16 h-16 rounded-full flex items-center justify-center text-white text-2xl mx-auto shadow-lg">
              <FaMapMarkerAlt />
            </div>

            <h2 className="mt-4 font-semibold text-lg">
              Aditya Degree College
            </h2>
            <p className="text-gray-600 text-sm">
              Suryarao Peta <br />
              Kakinada, Andhra Pradesh - 533003
            </p>

            <button className="mt-4 bg-red-600 hover:bg-red-700 text-white px-5 py-2 rounded-lg flex items-center gap-2 mx-auto shadow-md">
              <FaPaperPlane />
              Get Directions
            </button>
          </div>
        </div>

        {/* CONTACT INFO CARDS */}
        <div className="grid md:grid-cols-4 gap-6 mt-10">
          <InfoCard
            icon={<FaMapMarkerAlt />}
            title="Address"
            content={`Aditya Degree College\n Suryarao Peta\nKakinada, Andhrapradesh - 533003`}
          />

          <InfoCard
            icon={<FaPhone />}
            title="Phone"
            content={`+91 40 1234 5678\n+91 98765 43210`}
          />

          <InfoCard
            icon={<FaEnvelope />}
            title="Email"
            content={`info@adityacollege.edu\nadmissions@adityacollege.edu`}
          />

          <InfoCard
            icon={<FaClock />}
            title="Working Hours"
            content={`Monday - Friday: 9:00 AM - 5:00 PM\nSaturday: 9:00 AM - 1:00 PM\nSunday: Closed`}
          />
        </div>

        {/* CAMPUS LOCATIONS */}
        <div className="bg-white rounded-3xl shadow-lg p-8 mt-12">
          <div className="flex items-center gap-2 mb-6">
            <div className="bg-red-500 w-6 h-6 rounded-md flex items-center justify-center text-white text-xs">
              <FaMapMarkerAlt />
            </div>
            <h3 className="font-semibold text-lg">
              Campus Locations
            </h3>
          </div>

          <div className="grid md:grid-cols-3 gap-4">
            <CampusCard title="Computer Science" location="Block A, 2nd Floor" />
            <CampusCard title="Data Science" location="Block A, 3rd Floor" />
            <CampusCard title="Commerce" location="Block B, 1st Floor" />
            <CampusCard title="Arts & Humanities" location="Block C, Ground Floor" />
            <CampusCard title="Library" location="Central Block" />
            <CampusCard title="Cafeteria" location="Ground Floor, Block D" />
          </div>
        </div>

        {/* ACTION CARDS */}
        <div className="grid md:grid-cols-3 gap-8 mt-12">
  <ActionCard
    icon={<FaPhone />}
    title="Call Us"
    subtitle="Speak with our support team"
    bg="bg-blue-600"
  />

  <ActionCard
    icon={<FaEnvelope />}
    title="Email Us"
    subtitle="Send us your queries"
    bg="bg-green-600"
  />

  <ActionCard
    icon={<FaPaperPlane />}
    title="Visit Us"
    subtitle="Get directions to campus"
    bg="bg-red-600"
  />
</div>


      </div>
    </div>
  );
}

/* COMPONENTS */

function InfoCard({ icon, title, content }) {
  return (
    <div className="bg-white rounded-2xl shadow-md p-6">
      <div className="bg-red-600 w-10 h-10 rounded-lg flex items-center justify-center text-white mb-4">
        {icon}
      </div>
      <h4 className="font-semibold mb-2">{title}</h4>
      <p className="text-gray-600 text-sm whitespace-pre-line">
        {content}
      </p>
    </div>
  );
}

function CampusCard({ title, location }) {
  return (
    <div className="border rounded-xl p-4 hover:shadow-md transition bg-gray-50">
      <p className="font-medium">{title}</p>

      <div className="flex items-center gap-2 text-gray-500 text-sm mt-1">
        <span className="text-red-500 text-xs">
          <FaMapMarkerAlt />
        </span>
        <span>{location}</span>
      </div>
    </div>
  );
}


function ActionCard({ icon, title, subtitle, bg }) {
  return (
    <div className="bg-white rounded-2xl shadow-md p-8 text-center hover:shadow-lg transition">
      <div className={`${bg} w-14 h-14 rounded-2xl flex items-center justify-center text-white text-xl mx-auto mb-4 shadow`}>
        {icon}
      </div>
      <h4 className="font-semibold text-lg">{title}</h4>
      <p className="text-gray-500 text-sm mt-1">{subtitle}</p>
    </div>
  );
}

