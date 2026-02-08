import axios from "axios";
import React, { useEffect, useState } from "react";
import { User, Mail, AtSign, Edit, ArrowLeft, Phone } from "lucide-react";
import { Link, useParams } from "react-router-dom";

const ModernUserCard = () => {
  const [user, setUser] = useState({ id: "", name: "", username: "", email: "" });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const { id } = useParams();

  useEffect(() => {
    const loadUser = async () => {
      try {
        setLoading(true);
        const { data } = await axios.get(`http://localhost:8080/user/${id}`);
        setUser(data);
      } catch (e) {
        setError("⚠️ Failed to load user. Please try again.");
      } finally {
        setLoading(false);
      }
    };
    loadUser();
  }, [id]);

  const FieldRow = ({ icon, label, value, iconBg }) => (
    <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl hover:bg-gray-100 transition">
      <div className={`rounded-full p-3 ${iconBg}`}>{icon}</div>
      <div className="flex-2 min-w-0 text-left">
        <p className="text-sm text-gray-500">{label}</p>
        <p className="text-gray-700 font-bold truncate">{value || "—"}</p>
      </div>
    </div>
  );

  const SkeletonRow = () => (
    <div className="h-14 bg-gray-100 rounded-xl animate-pulse" />
  );

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-200 px-4 pt-20">
      <div className="w-full max-w-xl min-h-[750px] max-h-[800px] overflow-y-auto bg-white rounded-3xl shadow-lg overflow-hidden">
        
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-500 to-purple-600 px-5 py-3">
          <div className="flex items-center gap-3">
            <div className="bg-black/30 rounded-full p-4">
              <User className="w-8 h-8 text-white" />
            </div>
            <div>
              <h3 className="text-white font-bold text-2xl">User Details</h3>
              <p className="text-blue-100 text-xl text-left"> ID : {user.id || id}</p>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="p-2 space-y-4">
          {error && (
            <div className="text-sm text-red-600 bg-red-50 border border-red-100 rounded-lg p-3">
              {error}
            </div>
          )}
        {/* <div className="p-5 grid grid-cols-2 gap-4"> */}
          {loading ? (
            <>
              <SkeletonRow />
              <SkeletonRow />
              <SkeletonRow />
              <SkeletonRow />
            </>
          ) : (
            <>
              <FieldRow
                icon={<User className="w-7 h-7 text-orange-600 " />}
                iconBg="bg-orange-100"
                label="Full Name"
                value={user.name}
                textSize="text-lg"
              />
              <FieldRow
                icon={<AtSign className="w-6 h-6 text-blue-600" />}
                iconBg="bg-blue-100"
                label="Username"
                value={user.username ? `@${user.username}` : ""}
                textSize="text-lg"
              />
              <FieldRow
                icon={<Mail className="w-6 h-6 text-purple-600" />}
                iconBg="bg-purple-100"
                label="Email"
                value={user.email}
                textSize="text-lg"
              />
              <FieldRow
                icon={<Phone className="w-6 h-6 text-purple-600" />}
                iconBg="bg-purple-100"
                label="Phone"
                value={user.phone}
                textSize="text-lg"
              />
            </>
          )}
        </div>
        {/* </div> */}

        {/* Buttons */}
        <div className="px-2 pb-3 flex gap-4 pt-1">
          <Link
            to={`/edituser/${user.id || id}`}
            className="flex-1 flex items-center justify-center gap-2 
            bg-gradient-to-r from-cyan-400 to-cyan-950 
            hover:from-cyan-950 hover:to-cyan-400 hover:scale-105 
            text-white py-3 rounded-xl shadow-md transition text-lg"
          >
            <Edit className="w-4 h-4" />
            <span>Edit</span>
          </Link>
          <Link
            to="/"
            className="flex-1 flex items-center justify-center gap-2 
                    bg-gradient-to-r from-rose-500 to-rose-950 
                    hover:from-rose-900 hover:to-red-600 
                    hover:scale-105 text-white py-3 rounded-xl shadow-md 
                    transition-all duration-300 text-lg"
          >
            <ArrowLeft className="w-5 h-5" />
            <span>Back to Home</span>
          </Link>
        </div>
        {/* Footer */} 
        <div className="px-6 py-3 bg-gray-50 border-t border-gray-100"> 
          <p className="text-xs text-gray-600 font-bold text-center">
            Last updated just now
          </p> 
        </div>
      </div>
    </div>
  );
};

export default ModernUserCard;





// import axios from 'axios';
// import React, { use, useEffect, useState } from 'react'
// import { User, Mail, AtSign,Edit,ArrowLeft, Hash } from 'lucide-react';
// import { Link, useParams } from 'react-router-dom'
// // export default function ViewUser() {
// const ModernUserCard = () => {
//     const [user,setUser]=useState({
//         id:"",
//         name:"",
//         username:"",
//         email:""
//     })

//     const {id}=useParams();
//     useEffect(()=>{
//         loadUser();
//     },[]);

//     const loadUser=async ()=>{
//         const result=await axios.get(`http://localhost:8080/user/${id}`)
//         setUser(result.data)
//     }  
//     return (
//     <div className="max-w-md mx-auto bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-100 hover:shadow-2xl transition-all duration-300">
//       {/* Header with gradient */}
//       <div className="bg-gradient-to-r from-blue-500 to-purple-600 px-6 py-4">
//         <div className="flex items-center space-x-3">
//           <div className="bg-white/20 rounded-full p-2">
//             <User className="w-6 h-6 text-white" />
//           </div>
//           <div>
//             <h3 className="text-white font-semibold text-lg">User Details</h3>
//             <p className="text-blue-100 text-sm">ID: {user.id}</p>
//           </div>
//         </div>
//       </div>

//       {/* Content */}
//       <div className="p-6 space-y-4">
//         {/* Name */}
//         <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors duration-200">
//           <div className="bg-blue-100 rounded-full p-2">
//             <User className="w-5 h-5 text-blue-600" />
//           </div>
//           <div>
//             <p className="text-sm text-gray-500 font-medium">Full Name</p>
//             <p className="text-gray-900 font-semibold">{user.name}</p>
//           </div>
//         </div>

//         {/* Username */}
//         <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors duration-200">
//           <div className="bg-green-100 rounded-full p-2">
//             <AtSign className="w-5 h-5 text-green-600" />
//           </div>
//           <div>
//             <p className="text-sm text-gray-500 font-medium">Username</p>
//             <p className="text-gray-900 font-semibold">@{user.username}</p>
//           </div>
//         </div>

//         {/* Email */}
//         <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors duration-200">
//           <div className="bg-purple-100 rounded-full p-2">
//             <Mail className="w-5 h-5 text-purple-600" />
//           </div>
//           <div>
//             <p className="text-sm text-gray-500 font-medium">Email Address</p>
//             <p className="text-gray-900 font-semibold">{user.email}</p>
//           </div>
//         </div>
//       </div>
//        <div className="p-6 pt-0 flex space-x-3">
//         <Link 
//         //   onClick={handleEdit}
//         //   disabled={loading}

//           className="flex-1 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-300 text-white font-medium py-3 px-4 rounded-xl transition-all duration-200 flex items-center justify-center space-x-2 shadow-lg hover:shadow-xl disabled:cursor-not-allowed to={`/edituser/${user.id}`}"
//         >
//           <Edit className="w-4 h-4" />
//           <span>Edit User</span>
//         </Link>
        
//         <button 
//         //   onClick={handleBack}
//           className="flex-1 bg-gray-600 hover:bg-gray-700 text-white font-medium py-3 px-4 rounded-xl transition-all duration-200 flex items-center justify-center space-x-2 shadow-lg hover:shadow-xl"
//         >
//           <ArrowLeft className="w-4 h-4" />
//           <span>Back to Home</span>
//         </button>
//       </div>

//       {/* Footer with subtle pattern */}
//       <div className="px-6 py-4 bg-gray-50 border-t border-gray-100">
//         <p className="text-xs text-gray-400 text-center">Last updated just now</p>
//       </div>
//     </div>
//   );
// };

// export default ModernUserCard;
// //     return (
// //     <div className="container">
// //       <div className="row">
// //         <div className="col-md-6 offset-md-3 border rounded p-4 mt-2 shadow">
// //           <h2 className="text-center m-4">User Details</h2>
// //           <div className='card'>
// //             <div className='card-header'>
// //                 Details of user id : {user.id}
// //                 <ul className='list-group list-group-flush'>
// //                     <li className='list-group-item'>
// //                         <b>Name: </b>
// //                         {user.name}
// //                     </li>
// //                     <li className='list-group-item'>
// //                         <b>UserName: </b>
// //                         {user.username}
// //                     </li>
// //                     <li className='list-group-item'>
// //                         <b>Email: </b>
// //                         {user.email}
// //                     </li>
// //                 </ul>
// //             </div>
// //           </div>
// //           <Link className='btn btn-outline-primary mx-2' to={`/edituser/${user.id}`}>Edit</Link>
// //           <Link className="btn btn-outline-danger mx-2 transition-colors" to={"/"}>Back to Home</Link>
// //         </div>
// //         </div>
// //     </div>
// //   )
// // }
