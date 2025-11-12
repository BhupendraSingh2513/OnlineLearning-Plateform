import React, { useState, useContext } from "react";
import { FaWhatsapp, FaGraduationCap } from "react-icons/fa";
import { Moon, Sun } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { ThemeContext } from "../contexts/ThemeContext";
import { useAuth } from "../contexts/AuthContext";

export default function Login() {
  const { darkMode, toggleDarkMode } = useContext(ThemeContext);
  const { verifyOTP } = useAuth();
  const [isSignup, setIsSignup] = useState(false);
  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState("");
  const [showOtp, setShowOtp] = useState(false);
  const [name, setName] = useState("");
  const navigate = useNavigate();

  const handleSendOTP = async () => {
    const phoneRegex = /^[0-9]{10}$/;
    if (!phoneRegex.test(phone)) {
      return alert("Please enter a valid 10-digit WhatsApp number!");
    }

    // For demo purposes, set a fixed OTP
    if (phone === "1234567890") {
      sessionStorage.setItem('pendingOTP', '123456');
      sessionStorage.setItem('pendingPhone', phone);
      setShowOtp(true);
      setTimeout(() => alert("OTP sent to your WhatsApp!"), 500);
    } else {
      alert("For demo purposes, please use phone number: 1234567890");
    }
  };

  const handleVerifyOTP = async () => {
    if (otp.length === 6) {
      // For demo purposes, accept the demo OTP
      if (otp === "123456" && phone === "1234567890") {
        // Use the auth context's verifyOTP method
        const result = await verifyOTP(otp);
        if (result.success) {
          alert(isSignup ? "Account created successfully!" : "Login successful!");
          navigate("/");
        } else {
          alert(result.message);
        }
      } else {
        alert("Please use the demo credentials: Phone: 1234567890, OTP: 123456");
      }
    } else {
      alert("Please enter a valid 6-digit OTP");
    }
  };

  return (
    <div
      className={`relative min-h-screen flex items-center justify-center px-4 py-10 overflow-hidden transition-colors duration-300 ${
        darkMode ? "bg-gray-900 text-gray-100" : "bg-gradient-to-br from-blue-100 via-indigo-100 to-purple-200 text-gray-900"
      }`}
    >
      {/* Background elements */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div
          className="absolute top-20 left-10 w-72 h-72 bg-blue-400/30 rounded-full mix-blend-multiply filter blur-3xl animate-pulse"
        ></div>
        <div
          className="absolute bottom-10 right-10 w-72 h-72 bg-purple-400/30 rounded-full mix-blend-multiply filter blur-3xl animate-pulse"
        ></div>
      </div>

      <div
        className={`w-full max-w-sm sm:max-w-md lg:max-w-lg p-6 sm:p-8 rounded-2xl border shadow-2xl backdrop-blur-lg ${
          darkMode
            ? "bg-gray-800/80 border-gray-700"
            : "bg-white/70 border-gray-300"
        }`}
      >
        {/* Header with Theme Toggle */}
        <div className="flex justify-between items-center mb-6">
          <div className="flex items-center gap-2">
            <FaGraduationCap className="text-indigo-500 text-2xl" />
            <h2 className="text-xl sm:text-2xl font-semibold">
              {isSignup ? "Create Account" : "Welcome Back"}
            </h2>
          </div>
          <button
            onClick={toggleDarkMode}
            className="p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
          >
            {darkMode ? <Sun size={18} /> : <Moon size={18} />}
          </button>
        </div>

        {/* WhatsApp Logo */}
        <div className="flex justify-center mb-5">
          <div className="p-3 rounded-full bg-green-500/10">
            <FaWhatsapp className="text-green-500 text-4xl sm:text-5xl" />
          </div>
        </div>

        {/* Form */}
        <div className="space-y-4">
          {isSignup && (
            <div>
              <label className="text-sm font-medium block mb-1">Full Name</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter your full name"
                className={`w-full px-4 py-2.5 rounded-lg border text-sm sm:text-base outline-none transition-all ${
                  darkMode
                    ? "bg-gray-700 border-gray-600 focus:border-green-500"
                    : "bg-gray-50 border-gray-300 focus:border-green-500"
                }`}
              />
            </div>
          )}

          <div>
            <label className="text-sm font-medium block mb-1">WhatsApp Number</label>
            <input
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="Enter WhatsApp number"
              className={`w-full px-4 py-2.5 rounded-lg border text-sm sm:text-base outline-none transition-all ${
                darkMode
                  ? "bg-gray-700 border-gray-600 focus:border-green-500"
                  : "bg-gray-50 border-gray-300 focus:border-green-500"
              }`}
            />
          </div>

          {showOtp && (
            <div>
              <label className="text-sm font-medium block mb-1">Enter OTP</label>
              <input
                type="text"
                value={otp}
                onChange={(e) => setOtp(e.target.value)}
                placeholder="6-digit OTP"
                maxLength={6}
                className={`w-full px-4 py-2.5 rounded-lg border text-sm sm:text-base outline-none transition-all ${
                  darkMode
                    ? "bg-gray-700 border-gray-600 focus:border-green-500"
                    : "bg-gray-50 border-gray-300 focus:border-green-500"
                }`}
              />
            </div>
          )}

          {/* Buttons */}
          {!showOtp ? (
            <button
              onClick={handleSendOTP}
              className="w-full mt-4 flex items-center justify-center gap-2 bg-green-500 text-white py-2.5 rounded-lg font-semibold hover:bg-green-600 transition-all text-sm sm:text-base"
            >
              <FaWhatsapp />
              Send OTP
            </button>
          ) : (
            <button
              onClick={handleVerifyOTP}
              className="w-full mt-4 bg-indigo-600 text-white py-2.5 rounded-lg font-semibold hover:bg-indigo-700 transition-all text-sm sm:text-base"
            >
              Verify OTP
            </button>
          )}

          {/* Demo Credentials */}
          <div className="mt-6 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg border border-blue-200 dark:border-blue-800">
            <h3 className="text-sm font-semibold text-blue-800 dark:text-blue-200 mb-2">Demo Credentials</h3>
            <p className="text-xs text-blue-600 dark:text-blue-300">
              <strong>Phone:</strong> 1234567890<br />
              <strong>OTP:</strong> 123456
            </p>
          </div>
        </div>

        {/* Switch Login/Signup */}
        <p className="text-center text-sm mt-6 sm:mt-8">
          {isSignup ? "Already have an account?" : "Don’t have an account?"}{" "}
          <button
            onClick={() => {
              setIsSignup(!isSignup);
              setShowOtp(false);
              setOtp("");
            }}
            className="text-indigo-500 hover:underline font-medium"
          >
            {isSignup ? "Login" : "Sign Up"}
          </button>
        </p>
      </div>
    </div>
  );
}
