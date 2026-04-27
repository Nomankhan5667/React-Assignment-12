import React, { useState } from "react";
import { MdOutlineRemoveRedEye } from "react-icons/md";

export default function RegistrationForm() {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    password: "",
    confirmPassword: "",
    termsAccepted: false,
  });

  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [success, setSuccess] = useState(false);

  const validate = (name, value) => {
    switch (name) {
      case "fullName":
        if (!value) return "Full name required";
        if (value.length < 3) return "Min 3 characters";
        return "";

      case "email":
        if (!value) return "Email required";
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) return "Invalid email";
        return "";

      case "password":
        if (!value) return "Password required";
        if (value.length < 6) return "Min 6 characters";
        return "";

      case "confirmPassword":
        if (value !== formData.password) return "Passwords do not match";
        return "";

      case "termsAccepted":
        if (!value) return "Accept terms";
        return "";

      default:
        return "";
    }
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    const val = type === "checkbox" ? checked : value;

    setFormData((prev) => ({
      ...prev,
      [name]: val,
    }));

    setErrors((prev) => ({
      ...prev,
      [name]: validate(name, val),
    }));

    setSuccess(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    let newErrors = {};

    Object.keys(formData).forEach((key) => {
      newErrors[key] = validate(key, formData[key]);
    });

    setErrors(newErrors);

    const hasError = Object.values(newErrors).some((err) => err);

    if (!hasError) {
      setSuccess(true);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 via-black to-slate-800 p-4">
      {/* Glass Card */}
      <div className="w-full max-w-md rounded-3xl border border-white/20 bg-white/10 backdrop-blur-xl shadow-2xl p-8">
        <h2 className="text-3xl font-bold text-white text-center mb-8">
          Create Account
        </h2>

        {/* <p className="text-sm text-gray-300 mb-6">
          Fill your details to register
        </p> */}

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Full Name */}
          <div>
            <input
              type="text"
              name="fullName"
              placeholder="Full Name"
              onChange={handleChange}
              className={`w-full px-4 py-3 rounded-xl bg-white/10 border text-white placeholder-gray-300 outline-none backdrop-blur-md
              ${
                errors.fullName
                  ? "border-red-400"
                  : "border-white/20 focus:border-cyan-400"
              }`}
            />
            {errors.fullName && (
              <p className="text-red-300 text-xs mt-1">{errors.fullName}</p>
            )}
          </div>

          {/* Email */}
          <div>
            <input
              type="email"
              name="email"
              placeholder="Email"
              onChange={handleChange}
              className={`w-full px-4 py-3 rounded-xl bg-white/10 border text-white placeholder-gray-300 outline-none backdrop-blur-md
              ${
                errors.email
                  ? "border-red-400"
                  : "border-white/20 focus:border-cyan-400"
              }`}
            />
            {errors.email && (
              <p className="text-red-300 text-xs mt-1">{errors.email}</p>
            )}
          </div>

          {/* Password */}
          <div className="relative">
            <input
              type={showPassword ? "text" : "password"}
              name="password"
              placeholder="Password"
              onChange={handleChange}
              className={`w-full px-4 py-3 rounded-xl bg-white/10 border text-white placeholder-gray-300 outline-none backdrop-blur-md
              ${
                errors.password
                  ? "border-red-400"
                  : "border-white/20 focus:border-cyan-400"
              }`}
            />

            <span
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-4 top-4 cursor-pointer text-white text-lg"
            >
              <MdOutlineRemoveRedEye />
            </span>

            {errors.password && (
              <p className="text-red-300 text-xs mt-1">{errors.password}</p>
            )}
          </div>

          {/* Confirm Password */}
          <div className="relative">
            <input
              type={showConfirmPassword ? "text" : "password"}
              name="confirmPassword"
              placeholder="Confirm Password"
              onChange={handleChange}
              className={`w-full px-4 py-3 rounded-xl bg-white/10 border text-white placeholder-gray-300 outline-none backdrop-blur-md
              ${
                errors.confirmPassword
                  ? "border-red-400"
                  : "border-white/20 focus:border-cyan-400"
              }`}
            />

            <span
              onClick={() => setShowConfirmPassword(!showConfirmPassword)}
              className="absolute right-4 top-4 cursor-pointer text-white text-lg"
            >
              <MdOutlineRemoveRedEye />
            </span>

            {errors.confirmPassword && (
              <p className="text-red-300 text-xs mt-1">
                {errors.confirmPassword}
              </p>
            )}
          </div>

          {/* Checkbox */}
          <div className="flex items-center gap-2 text-white">
            <input
              type="checkbox"
              name="termsAccepted"
              onChange={handleChange}
              className="accent-cyan-400"
            />
            <span>Accept Terms & Conditions</span>
          </div>

          {errors.termsAccepted && (
            <p className="text-red-300 text-xs">{errors.termsAccepted}</p>
          )}

          {/* Success Message */}
          {success && (
            <div className="bg-green-500/20 border border-green-300 text-green-200 p-3 rounded-xl text-sm">
              Registration Successful!
            </div>
          )}

          {/* Button */}
          <button
            type="submit"
            className="w-full py-3 rounded-xl bg-cyan-400 text-black font-semibold hover:bg-cyan-300 transition duration-300 shadow-lg"
          >
            Register
          </button>
        </form>
      </div>
    </div>
  );
}
