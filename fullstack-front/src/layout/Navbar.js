import React from "react";
import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 w-full bg-gradient-to-r from-blue-500 to-purple-700 shadow-md py-3 px-6 z-50">
      <div className="flex items-center justify-between">
        {/* Brand */}
        <Link
          to="/"
          className="text-white font-bold text-lg uppercase tracking-wide no-underline hover:no-underline"
        >
          Full Stack Application
        </Link>

        {/* Nav Links */}
        <div className="flex items-center gap-6">
          <Link
            to="/"
            className="text-white hover:text-gray-200 font-medium no-underline hover:no-underline"
          >
            Home
          </Link>
          <Link
            to="/about"
            className="text-white hover:text-gray-200 font-medium no-underline hover:no-underline"
          >
            About
          </Link>
          <Link
            to="/contact"
            className="text-white hover:text-gray-200 font-medium no-underline hover:no-underline"
          >
            Contact
          </Link>

          {/* Add User Button */}
          <Link
            to="/adduser"
            className="bg-white text-purple-700 font-semibold px-4 py-1.5 rounded-full shadow-sm hover:bg-gray-100 transition no-underline hover:no-underline"
          >
            + Add User
          </Link>
        </div>
      </div>
    </nav>
  );
}



// import { Button } from 'bootstrap'
// import React from 'react'
// import { Link } from 'react-router-dom'

// export default function Navbar() {
//     return (
//         <div>
//             <nav className="navbar navbar-expand-lg navbar-dark bg-primary position:fixed">
//                 <div className="container-fluid">
//                     <Link className="navbar-brand" to="/">FULL STACK APPLICATION</Link>
//                     <button className="navbar-toggler" type="button" 
//                     data-bs-toggle="collapse" 
//                     data-bs-target="#navbarSupportedContent" 
//                     aria-controls="navbarSupportedContent" 
//                     aria-expanded="false" 
//                     aria-label="Toggle navigation">
//                         <span className="navbar-toggler-icon"></span>
//                     </button>

//                     <Link className="btn btn-outline-light" to="/adduser">Add User</Link>
                    
//                 </div>
//             </nav>


//         </div>
//     )
// }
