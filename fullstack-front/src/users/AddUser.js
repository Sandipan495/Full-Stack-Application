import axios from "axios";
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { User, Save, ArrowLeft } from "lucide-react";

export default function AddUser() {
  let navigate = useNavigate();

  const [user, setUser] = useState({
    name: "",
    username: "",
    email: "",
    phone: ""
  });

  const [countryCode, setCountryCode] = useState("+91"); // default India
  const { name, username, email, phone } = user;

  const onInputChange = (e) => {
    setUser({ ...user, [e.target.name]: e.target.value });
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    const newUser = { ...user, phone: `${countryCode} ${phone}` }; // save with country code
    await axios.post("http://localhost:8080/user", newUser);
    navigate("/");
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100 px-4 pt-20">
      <div className="w-full max-w-xl min-h-[750px] max-h-[900px] overflow-y-auto bg-white rounded-3xl shadow-lg overflow-hidden">
        {/* Header */}
        <div className="bg-gradient-to-r from-green-500 to-teal-600 px-7 py-6">
          <div className="flex items-center gap-2">
            <div className="bg-white/30 rounded-full p-4">
              <User className="w-10 h-10 text-white" />
            </div>
            <div>
              <h3 className="text-white font-bold text-2xl text-left">
                Register User
              </h3>
              <p className="text-green-100 text-lg text-left">
                Add new user details below
              </p>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="p-6 space-y-5">
          <form onSubmit={(e) => onSubmit(e)} className="space-y-5">
            {/* Name */}
            <div className="relative">
              <input
                type="text"
                id="name"
                name="name"
                value={name}
                onChange={onInputChange}
                placeholder=" "
                required
                className="peer block w-full rounded-xl border border-gray-300 bg-transparent px-3 pt-5 pb-2 text-gray-900 placeholder-transparent focus:border-green-500 focus:ring-2 focus:ring-green-500 focus:outline-none transition-all"
              />
              <label
                htmlFor="name"
                className="absolute left-3 top-2 text-gray-500 text-sm transition-all 
                          peer-placeholder-shown:top-5 peer-placeholder-shown:text-gray-400 
                          peer-placeholder-shown:text-base peer-focus:top-2 
                          peer-focus:text-green-600 peer-focus:text-sm"
              >
                Full Name
              </label>
            </div>

            {/* Username */}
            <div className="relative">
              <input
                type="text"
                id="username"
                name="username"
                value={username}
                onChange={onInputChange}
                placeholder=" "
                required
                autoComplete="off"
                className="peer block w-full rounded-xl border border-gray-300 bg-transparent px-3 pt-5 pb-2 text-gray-900 placeholder-transparent focus:border-green-500 focus:ring-2 focus:ring-green-500 focus:outline-none transition-all"
              />
              <label
                htmlFor="username"
                className="absolute left-3 top-2 text-gray-500 text-sm transition-all 
                          peer-placeholder-shown:top-5 peer-placeholder-shown:text-gray-400 
                          peer-placeholder-shown:text-base peer-focus:top-2 
                          peer-focus:text-green-600 peer-focus:text-sm"
              >
                Username
              </label>
            </div>

            {/* Email */}
            <div className="relative">
              <input
                type="email"
                id="email"
                name="email"
                value={email}
                onChange={onInputChange}
                placeholder=" "
                required
                autoComplete="email"
                className="peer block w-full rounded-xl border border-gray-300 bg-transparent px-3 pt-5 pb-2 text-gray-900 placeholder-transparent focus:border-green-500 focus:ring-2 focus:ring-green-500 focus:outline-none transition-all"
              />
              <label
                htmlFor="email"
                className="absolute left-3 top-2 text-gray-500 text-sm transition-all 
                          peer-placeholder-shown:top-5 peer-placeholder-shown:text-gray-400 
                          peer-placeholder-shown:text-base peer-focus:top-2 
                          peer-focus:text-green-600 peer-focus:text-sm"
              >
                Email
              </label>
            </div>

            {/* Country Code + Phone */}
            <div className="flex gap-3">
              <select
                value={countryCode}
                onChange={(e) => setCountryCode(e.target.value)}
                className="w-28 rounded-xl border border-gray-300 bg-white px-3 py-2 text-gray-900 focus:border-green-500 focus:ring-2 focus:ring-green-500 focus:outline-none transition-all"
              >
                <option value="+91">🇮🇳 +91</option>
                <option value="+1">🇺🇸 +1</option>
                <option value="+44">🇬🇧 +44</option>
                <option value="+61">🇦🇺 +61</option>
                <option value="+81">🇯🇵 +81</option>
              </select>
              <div className="relative flex-1">
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={phone}
                  onChange={onInputChange}
                  placeholder=" "
                  required
                  autoComplete="tel"
                  className="peer block w-full rounded-xl border border-gray-300 bg-transparent px-3 pt-5 pb-2 text-gray-900 placeholder-transparent focus:border-green-500 focus:ring-2 focus:ring-green-500 focus:outline-none transition-all"
                />
                <label
                  htmlFor="phone"
                  className="absolute left-3 top-2 text-gray-500 text-sm transition-all 
                            peer-placeholder-shown:top-5 peer-placeholder-shown:text-gray-400 
                            peer-placeholder-shown:text-base peer-focus:top-2 
                            peer-focus:text-green-600 peer-focus:text-sm"
                >
                  Phone No.
                </label>
              </div>
            </div>

            {/* Buttons */}
            <div className="flex gap-4 pt-4">
              <button
                type="submit"
                className="flex-1 flex items-center justify-center gap-2 bg-green-600 hover:bg-teal-700 text-white py-3 rounded-xl shadow-md transition text-lg"
              >
                <Save className="w-5 h-5" />
                <span>Register</span>
              </button>
              <Link
                to="/"
                className="flex-1 flex items-center justify-center gap-2 bg-gray-700 hover:bg-red-900 text-white py-3 rounded-xl shadow-md transition text-lg"
              >
                <ArrowLeft className="w-5 h-5" />
                <span>Cancel</span>
              </Link>
            </div>
          </form>
        </div>

        {/* Footer */}
          <div className="px-4 py-2 border-t border-gray-100 bg-gray-100">
            <p className="text-sm text-gray-400 text-center">
              Add a new user to the system
            </p>
          </div>

      </div>
    </div>
  );
}
