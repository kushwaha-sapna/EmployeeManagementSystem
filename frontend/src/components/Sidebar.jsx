// // import { Link } from "react-router-dom";

// // const Sidebar = () => {
// //   return (
// //     <div className="w-64 bg-slate-900 text-white min-h-screen">

// //       <div className="text-2xl font-bold p-5 border-b border-slate-700">
// //         EMS
// //       </div>

// //       <ul className="p-4 space-y-4">

// //         <li>
// //           <Link to="/dashboard">
// //             Dashboard
// //           </Link>
// //         </li>

// //         <li>
// //           <Link to="/employees">
// //             Employees
// //           </Link>
// //         </li>
// //          <li>
// //           <Link to="/employees/add">
// //              Add Employees
// //           </Link>
// //         </li>

// //         <li>
// //           <Link to="/attendance">
// //             Attendance
// //           </Link>
// //         </li>

// //         <li>
// //           <Link to="/leaves">
// //             Leaves
// //           </Link>
// //         </li>

// //       </ul>

// //     </div>
// //   );
// // };

// // export default Sidebar;





// import React from 'react';
// import { useNavigate } from 'react-router-dom';

// export default function Sidebar({ user, handleLogout }) {
//   return (
//     <div className="w-64 bg-slate-800 text-white min-h-screen p-5 flex flex-col justify-between">
//       <div>
//         <h2 className="text-2xl font-black tracking-wider mb-8 text-blue-400">EMS PANELS</h2>
//         <div className="mb-6 p-3 bg-slate-700 rounded-lg">
//           <p className="text-sm text-gray-400">Logged in as:</p>
//           <p className="font-bold text-md">{user?.name}</p>
//           <span className="text-xs uppercase bg-blue-500 px-2 py-0.5 rounded text-white font-semibold">{user?.role}</span>
//         </div>
//         <nav className="space-y-2">
//           <p className="text-gray-300 hover:bg-slate-700 p-2 rounded cursor-pointer transition">📊 Dashboard</p>
//           <p className="text-gray-300 hover:bg-slate-700 p-2 rounded cursor-pointer transition">👤 Profile Details</p>
//           <p className="text-gray-300 hover:bg-slate-700 p-2 rounded cursor-pointer transition">📅 Attendance & Leaves</p>
//         </nav>
//       </div>
//       <button onClick={handleLogout} className="w-full bg-red-600 hover:bg-red-700 text-white py-2 px-4 rounded-lg font-bold transition">
//         Log Out
//       </button>
//     </div>
//   );
// }











import React from 'react';
import { useNavigate } from 'react-router-dom';

export default function Sidebar({ user, handleLogout }) {
  const navigate = useNavigate();

  return (
    <div className="w-64 bg-slate-800 text-white min-h-screen p-5 flex flex-col justify-between">
      <div>
        <h2 className="text-2xl font-black tracking-wider mb-8 text-[#2bb494]">Employee MS</h2>
        <div className="mb-6 p-3 bg-slate-700 rounded-lg">
          <p className="text-xs text-gray-400">Logged in as:</p>
          <p className="font-bold text-sm capitalize">{user?.name}</p>
          <span className="text-[10px] uppercase bg-blue-500 px-2 py-0.5 rounded text-white font-bold mt-1 inline-block">
            {user?.role}
          </span>
        </div>
        
        <nav className="space-y-2">
          {user?.role === 'admin' ? (
            /* ================= ADMIN SIDEBAR CONTROLS ================= */
            <>
              <p onClick={() => navigate('/dashboard')} className="text-sm text-gray-300 hover:bg-slate-700 p-2.5 rounded cursor-pointer transition font-medium">📊 Dashboard</p>
              <p className="text-sm text-gray-300 hover:bg-slate-700 p-2.5 rounded cursor-pointer transition font-medium">👥 Employees</p>
              <p className="text-sm text-gray-300 hover:bg-slate-700 p-2.5 rounded cursor-pointer transition font-medium">🏢 Departments</p>
              <p className="text-sm text-gray-300 hover:bg-slate-700 p-2.5 rounded cursor-pointer transition font-medium">📅 Leaves</p>
              <p className="text-sm text-gray-300 hover:bg-slate-700 p-2.5 rounded cursor-pointer transition font-medium">💵 Salary</p>
              <p className="text-sm text-gray-300 hover:bg-slate-700 p-2.5 rounded cursor-pointer transition font-medium">⚙️ Setting</p>
            </>
          ) : (
            /* ================= EMPLOYEE SIDEBAR CONTROLS ================= */
            <>
              <p onClick={() => navigate('/employee-dashboard')} className="text-sm text-gray-300 hover:bg-slate-700 p-2.5 rounded cursor-pointer transition font-medium">📊 Dashboard</p>
              <p className="text-sm text-gray-300 hover:bg-slate-700 p-2.5 rounded cursor-pointer transition font-medium">👤 Profile Details</p>
              <p className="text-sm text-gray-300 hover:bg-slate-700 p-2.5 rounded cursor-pointer transition font-medium">📅 Attendance & Leaves</p>
            </>
          )}
        </nav>
      </div>
      
      <button onClick={handleLogout} className="w-full bg-red-600 hover:bg-red-700 text-white py-2 px-4 rounded font-bold text-sm transition">
        Log Out
      </button>
    </div>
  );
}