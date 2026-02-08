import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import { Users, Eye, Edit2, Trash2, Mail, Phone } from "lucide-react";

export default function UserList() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    loadUsers();
  }, []);

  const loadUsers = async () => {
    const result = await axios.get("http://localhost:8080/users");
    setUsers(result.data);
  };

  const deleteUser = async (id) => {
    const confirmDelete = window.confirm("Are you sure you want to delete this user?");
    if (!confirmDelete) return;
    await axios.delete(`http://localhost:8080/user/${id}`);
    loadUsers();
  };

  return (
    <div className="flex justify-center min-h-screen inset-0 bg-gradient-to-br from-indigo-900 via-purple-900 to-gray-900  sm:px-4 pt-20">
      <div className="w-full max-w-7xl justify-center bg-white rounded-3xl shadow-3xl overflow-hidden h-auto">
        {/* Header */}
        <div className="bg-gradient-to-r from-fuchsia-800 to-cyan-950 px-5 sm:px-7 py-6 flex items-center gap-3">
          <div className="bg-white/30 rounded-full p-4">
            <Users className="w-10 h-10 text-white" />
          </div>
          <div>
            <h3 className="text-white font-bold text-xl sm:text-2xl text-left">User Management</h3>
            <p className="text-green-100 text-sm sm:text-lg">Manage all registered users</p>
          </div>
        </div>

        {/* Table Wrapper */}
        <div className="p-5 sm:p-6 overflow-x-auto">
          <table className="w-full table-auto border-collapse rounded-lg overflow-hidden shadow-md text-sm sm:text-base">
            <thead>
              <tr className="bg-purple-100 text-gray-700 text-center text-lg uppercase tracking-wider">
                <th className="px-3 sm:px-4 py-2 sm:py-3">S.N.</th>
                <th className="px-3 sm:px-4 py-2 sm:py-3">Name</th>
                <th className="px-3 sm:px-4 py-2 sm:py-3">Username</th>
                <th className="px-3 sm:px-4 py-2 sm:py-3">Email</th>
                <th className="px-3 sm:px-4 py-2 sm:py-3">Phone</th>
                <th className="px-3 sm:px-4 py-2 sm:py-3 text-center">Action</th>
              </tr>
            </thead>
            <tbody className="text-black-700 divide-y divide-black-200">
              {users.map((user, index) => (
                <tr
                  key={user.id}
                  className={`transition hover:scale-105 ${
                    index % 2 === 0 ? "bg-neutral-100" : "bg-zinc-300"
                  } hover:!bg-lime-100`}
                >

                  <td className="px-3 sm:px-4 py-4 sm:py-4 font-medium">{index + 1}</td>
                  <td className="px-4 sm:px-4 py-4 sm:py-4 font-semibold text-gray-900">
                    {user.name}
                  </td>
                  <td className="px-3 sm:px-4 py-4 sm:py-4">{user.username}</td>

                  {/* Email */}
                  <td className="px-3 sm:px-4 py-4 sm:py-4 max-w-[180px] sm:max-w-xl">
                    <span
                      className="inline-flex items-center gap-2 text-gray-700 "
                      title={user.email} // tooltip on hover/tap
                    >
                      <Mail className="w-4 h-4 text-blue-500 shrink-0" />
                      {user.email}
                    </span>
                  </td>

                  {/* Phone */}
                  <td className="px-3 sm:px-4 py-2 sm:py-4 whitespace-nowrap">
                    <span className="inline-flex items-center gap-2 text-gray-700">
                      <Phone className="w-4 h-4 text-green-500 shrink-0" />
                      {user.phone}
                    </span>
                  </td>

                  {/* Action Buttons */}
                 <td className="px-2 sm:px-4 py-2 sm:py-4 flex flex-wrap justify-center gap-2">

  {/* View Button */}
  <Link
    to={`/viewuser/${user.id}`}
    className="flex items-center justify-center gap-2 px-4 py-2 rounded-lg 
      bg-gradient-to-r from-blue-500 to-indigo-600 
      hover:from-indigo-700 hover:to-blue-600 
      text-white font-medium text-sm sm:text-base 
      shadow-sm transition-all duration-300 transform hover:scale-105 w-28 h-10"
  >
    <Eye className="w-5 h-5" /> View
  </Link>

  {/* Edit Button */}
  <Link
    to={`/edituser/${user.id}`}
    className="flex items-center justify-center gap-2 px-4 py-2 rounded-lg 
      bg-gradient-to-r from-amber-500 to-orange-600 
      hover:from-orange-700 hover:to-amber-600 
      text-white font-medium text-sm sm:text-base 
      shadow-sm transition-all duration-300 transform hover:scale-105 w-28 h-10"
  >
    <Edit2 className="w-5 h-5" /> Edit
  </Link>

  {/* Delete Button */}
  <button
    onClick={() => deleteUser(user.id)}
    className="flex items-center justify-center gap-2 px-4 py-2 rounded-lg 
      bg-gradient-to-r from-rose-500 to-red-600 
      hover:from-red-700 hover:to-rose-600 
      text-white font-medium text-sm sm:text-base 
      shadow-sm transition-all duration-300 transform hover:scale-105 w-28 h-10"
  >
    <Trash2 className="w-5 h-5" /> Delete
  </button>

</td>

                </tr>
              ))}
              {users.length === 0 && (
                <tr>
                  <td colSpan="6" className="text-center py-6 text-gray-500">
                    No users found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Footer */}
        <div className="px-6 py-4 bg-gray-50 border-t border-gray-100">
          <p className="text-lg text-gray-400 text-center">
            Manage, edit, and remove users from the system
          </p>
        </div>
      </div>
    </div>
  );
}
