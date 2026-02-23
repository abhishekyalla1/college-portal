import { BrowserRouter,Routes, Route, useLocation } from "react-router-dom";
import { AnimatePresence } from "framer-motion";

import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import StudentDetails from "./pages/StudentDetails";
import StudentProfile1 from "./pages/StudentProfile1";
import CollegeLocation from "./pages/CollegeLocation";
import Profile from "./pages/Profile";

/* STUDENT PORTAL */
import StudentLayout from "./pages/student/StudentLayout";
import StudentDashboard from "./pages/student/StudentDashboard";
import DegreeGroups from "./pages/student/DegreeGroups";
import Subjects from "./pages/student/Subjects";
import PDFs from "./pages/student/PDFs";
import Location from "./pages/student/Location";
import StudentProfile from "./pages/student/StudentProfile";

function App() {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
  {/* LOGIN */}
  <Route path="/" element={<Login />} />

  {/* FACULTY */}
  <Route path="/dashboard" element={<Dashboard />} />
  <Route path="/students" element={<StudentDetails />} />
  <Route path="/student-profile/:id" element={<StudentProfile1 />} />
  <Route path="/location" element={<CollegeLocation />} />
  <Route path="/profile" element={<Profile />} />

  {/* STUDENT PORTAL (NESTED ROUTES) */}
  <Route path="/student" element={<StudentLayout />}>
    {/* <Route index element={<StudentDashboard />} /> */}

    <Route path="dashboard" element={<StudentDashboard />} />
    <Route path="groups" element={<DegreeGroups />} />
    <Route path="subjects" element={<Subjects />} />
    <Route path="pdfs" element={<PDFs />} />
    <Route path="location" element={<Location />} />
    <Route path="profile" element={<StudentProfile />} />
  </Route>
</Routes>

    </AnimatePresence>
  );
}

export default App;
