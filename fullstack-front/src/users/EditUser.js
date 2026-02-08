import axios from "axios";
import React, { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { User, Save, ArrowLeft } from "lucide-react";

export default function EditUser() {
  let navigate = useNavigate();
  const { id } = useParams();

  const [user, setUser] = useState({
    name: "",
    username: "",
    email: "",
    phone: ""
  });

  const [countryCode, setCountryCode] = useState("+91"); // default India
  const [loading, setLoading] = useState(true); // ⬅️ added loading state

  const { name, username, email, phone } = user;

  const onInputChange = (e) => {
    setUser({ ...user, [e.target.name]: e.target.value });
  };

  useEffect(() => {
    loadUser();
  }, []);

  const onSubmit = async (e) => {
    e.preventDefault();
    const updatedUser = { ...user, phone: `${countryCode} ${phone}` };
    await axios.put(`http://localhost:8080/user/${id}`, updatedUser);
    navigate("/");
  };

  const loadUser = async () => {
    try {
      setLoading(true);
      const result = await axios.get(`http://localhost:8080/user/${id}`);
      if (result.data.phone) {
        const parts = result.data.phone.split(" ");
        if (parts.length > 1) {
          setCountryCode(parts[0]);
          setUser({ ...result.data, phone: parts[1] });
        } else {
          setUser(result.data);
        }
      } else {
        setUser(result.data);
      }
    } catch (error) {
      console.error("Error loading user:", error);
    } finally {
      setLoading(false);
    }
  };

  // ⬅️ Skeleton component
  const SkeletonRow = () => (
    <div className="h-14 bg-gray-200 rounded-xl animate-pulse" />
  );

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100 px-4 pt-20">
      <div className="w-full max-w-xl  overflow-y-auto bg-white rounded-3xl shadow-lg overflow-hidden">
        {/* Header */}
        <div className="bg-gradient-to-r from-fuchsia-800 to-amber-300 px-7 py-6">
          <div className="flex items-center gap-2">
            <div className="bg-white/30 rounded-full p-4">
              <User className="w-10 h-10 text-white" />
            </div>
            <div>
              <h3 className="text-white font-bold text-2xl text-left">
                {loading ? (
                  <span className="bg-white/30 rounded w-24 h-6 inline-block animate-pulse" />
                ) : (
                  "Edit User"
                )}
              </h3>
              <p className="text-blue-100 text-lg text-left">
                {loading ? (
                  <span className="bg-white/20 rounded w-40 h-4 inline-block animate-pulse" />
                ) : (
                  "Update user details below"
                )}
              </p>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="p-6 space-y-5">
          {loading ? (
            <>
              <SkeletonRow />
              <SkeletonRow />
              <SkeletonRow />
              <SkeletonRow />
              <div className="flex gap-4 pt-4">
                <div className="h-12 flex-1 bg-gray-200 rounded-xl animate-pulse" />
                <div className="h-12 flex-1 bg-gray-200 rounded-xl animate-pulse" />
              </div>
            </>
          ) : (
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
                  className="peer block w-full rounded-xl border border-gray-300 bg-transparent px-3 pt-5 pb-2 text-gray-900 placeholder-transparent focus:border-blue-500 focus:ring-2 focus:ring-blue-500 focus:outline-none transition-all"
                />
                <label
                  htmlFor="name"
                  className="absolute left-3 top-2 text-gray-500 text-sm transition-all 
                            peer-placeholder-shown:top-5 peer-placeholder-shown:text-gray-400 
                            peer-placeholder-shown:text-base peer-focus:top-2 
                            peer-focus:text-blue-600 peer-focus:text-sm"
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
                  className="peer block w-full rounded-xl border border-gray-300 bg-transparent px-3 pt-5 pb-2 text-gray-900 placeholder-transparent focus:border-blue-500 focus:ring-2 focus:ring-blue-500 focus:outline-none transition-all"
                />
                <label
                  htmlFor="username"
                  className="absolute left-3 top-2 text-gray-500 text-sm transition-all 
                            peer-placeholder-shown:top-5 peer-placeholder-shown:text-gray-400 
                            peer-placeholder-shown:text-base peer-focus:top-2 
                            peer-focus:text-blue-600 peer-focus:text-sm"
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
                  className="peer block w-full rounded-xl border border-gray-300 bg-transparent px-3 pt-5 pb-2 text-gray-900 placeholder-transparent focus:border-blue-500 focus:ring-2 focus:ring-blue-500 focus:outline-none transition-all"
                />
                <label
                  htmlFor="email"
                  className="absolute left-3 top-2 text-gray-500 text-sm transition-all 
                            peer-placeholder-shown:top-5 peer-placeholder-shown:text-gray-400 
                            peer-placeholder-shown:text-base peer-focus:top-2 
                            peer-focus:text-blue-600 peer-focus:text-sm"
                >
                  Email
                </label>
              </div>

              {/* Country Code + Phone */}
              <div className="flex gap-3">
                <select
                  value={countryCode}
                  onChange={(e) => setCountryCode(e.target.value)}
                  className="w-28 rounded-xl border border-gray-300 bg-white px-3 py-2 text-gray-900 focus:border-blue-500 focus:ring-2 focus:ring-blue-500 focus:outline-none transition-all"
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
                    className="peer block w-full rounded-xl border border-gray-300 bg-transparent px-3 pt-5 pb-2 text-gray-900 placeholder-transparent focus:border-blue-500 focus:ring-2 focus:ring-blue-500 focus:outline-none transition-all"
                  />
                  <label
                    htmlFor="phone"
                    className="absolute left-3 top-2 text-gray-500 text-sm transition-all 
                              peer-placeholder-shown:top-5 peer-placeholder-shown:text-gray-400 
                              peer-placeholder-shown:text-base peer-focus:top-2 
                              peer-focus:text-blue-600 peer-focus:text-sm"
                  >
                    Phone No.
                  </label>
                </div>
              </div>

              {/* Buttons */}
              <div className="flex gap-3 pt-2">
                <button
                  type="submit"
                  className="flex-1 flex items-center justify-center gap-2 bg-gradient-to-r from-cyan-400 to-cyan-950 
                  hover:from-cyan-950 hover:to-cyan-400 hover:scale-105 text-white py-3 rounded-xl shadow-md transition text-lg"
                >
                  <Save className="w-5 h-5" />
                  <span>Save Changes</span>
                </button>
                <Link
                  to="/"
                    className="flex-1 flex items-center justify-center gap-2 
                    bg-gradient-to-r from-rose-500 to-rose-950 
                    hover:from-rose-900 hover:to-red-600 
                    hover:scale-105 text-white py-3 rounded-xl shadow-md 
                    transition-all duration-300 text-lg"
                >
                  <ArrowLeft className="w-5 h-5" />
                  <span>Cancel</span>
                </Link>
              </div>
            </form>
          )}
        </div>

          {/* Footer */}
        <div className="px-4 py-3 bg-gray-200 border-t border-gray-100">
          <p className="text-xs text-gray-800 font-bold text-center">
            Editing user ID: {id}
          </p>
        </div>
      </div>
    </div>
  );
}
