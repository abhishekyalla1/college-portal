import { useState, useContext } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import {
  FaGraduationCap,
  FaEye,
  FaEyeSlash,
  FaMoon,
  FaSun,
} from "react-icons/fa";
import { ThemeContext } from "../context/ThemeContext";

export default function Login() {
  const [role, setRole] = useState("faculty");
  const [showPassword, setShowPassword] = useState(false);
  const { dark, setDark } = useContext(ThemeContext);
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [identifier, setIdentifier] = useState("");

  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState({});


  const handleLogin = () => {
  let newErrors = {};

  // Faculty → validate email
  if (role === "faculty") {
    if (!identifier.trim()) {
      newErrors.identifier = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(identifier)) {
      newErrors.identifier = "Enter valid email address";
    }
  }

  // Student → validate roll number
  if (role === "student") {
    if (!identifier.trim()) {
      newErrors.identifier = "Roll Number is required";
    }
  }

  // Password validation
  if (!password.trim()) {
    newErrors.password = "Password is required";
  } else if (password.length < 6) {
    newErrors.password = "Password must be at least 6 characters";
  }

  setErrors(newErrors);

  if (Object.keys(newErrors).length === 0) {
    localStorage.setItem("role", role);

    if (role === "faculty") {
      navigate("/dashboard");
    } else {
      navigate("/student");
    }
  }
};



  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="min-h-screen bg-gray-100 dark:bg-[#111827] flex flex-col items-center justify-center px-4"
    >
      {/* Dark Mode Button */}
      <div className="absolute top-6 dark:text-white right-6">
        <button onClick={() => setDark(!dark)}>
          {dark ? <FaSun size={22} /> : <FaMoon size={22} />}
        </button>
      </div>

      {/* Logo Circle */}
      <div className="bg-primary w-24 h-24 rounded-full flex items-center justify-center shadow-lg">
        <FaGraduationCap className="text-white text-3xl" />
      </div>

      {/* Title */}
      <h2 className="mt-6 text-2xl font-bold dark:text-white ">
        {role === "faculty" ? "Faculty Login" : "Student Login"}
      </h2>
      <p className="text-sm text-gray-500 mb-6">
        Aditya Degree College, Kakinada
      </p>

      {/* Toggle */}
      <div className="flex bg-gray-200 dark:bg-gray-700 rounded-full p-1 mb-6 w-72">
        <button
          onClick={() => setRole("faculty")}
          className={`w-1/2 py-2 rounded-full transition ${
            role === "faculty"
              ? "bg-primary text-white"
              : "text-gray-600 dark:text-gray-300"
          }`}
        >
          Faculty
        </button>
        <button
          onClick={() => setRole("student")}
          className={`w-1/2 py-2 rounded-full transition ${
            role === "student"
              ? "bg-primary text-white"
              : "text-gray-600 dark:text-gray-300"
          }`}
        >
          Student
        </button>
      </div>

      {/* Form */}
      <div className="w-full max-w-sm space-y-4">

        <div>
  <label className="text-sm dark:text-white font-medium">
    {role === "faculty" ? "Email Address" : "Roll Number"}
  </label>

  <input
    type={role === "faculty" ? "email" : "text"}
    value={identifier}
    onChange={(e) => setIdentifier(e.target.value)}
    placeholder={
      role === "faculty"
        ? "your.email@example.com"
        : "Enter your roll number"
    }
    className={`w-full mt-2 p-3 rounded-xl bg-gray-200 dark:bg-gray-700 outline-none 
      ${
        errors.identifier
          ? "border-2 border-red-500"
          : "focus:ring-2 focus:ring-primary"
      }`}
  />

  {errors.identifier && (
    <p className="text-red-500 text-sm mt-1">
      {errors.identifier}
    </p>
  )}
</div>


        <div>
          <label className="text-sm dark:text-white font-medium">Password</label>
          <div className="relative mt-2">
           <input
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                className={`w-full p-3 rounded-xl bg-gray-200 dark:bg-gray-700 outline-none 
                  ${errors.password ? "border-2 border-red-500" : "focus:ring-2 focus:ring-primary"}`}
              />

              {errors.password && (
                <p className="text-red-500 text-sm mt-1">{errors.password}</p>
              )}

            <button
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-4 top-3 text-gray-500"
            >
              {showPassword ? <FaEyeSlash /> : <FaEye />}
            </button>
          </div>
        </div>

        <div className="text-right text-sm text-primary cursor-pointer">
          Forgot Password?
        </div>

        <button
          onClick={handleLogin}
          className="w-full bg-primary hover:bg-red-700 transition text-white p-3 rounded-xl font-semibold shadow-md"
        >
          Login
        </button>

        <p className="text-center dark:text-white  text-sm">
          You have no account?{" "}
          <span className="text-primary font-semibold cursor-pointer">
            Sign up
          </span>
        </p>

        <div className="bg-red-50 dark:bg-red-900/30  dark:text-white p-3 rounded-xl text-xs text-center">
         Note: Use any {role === "faculty" ? "email" : "roll number"} and password (min 6 chars) to login

        </div>

        <p className="text-center   text-xs text-gray-500 dark:text-white mt-6">
          For {role === "faculty" ? "faculty and employees" : "students"} only
        </p>

      </div>
    </motion.div>
  );
}
