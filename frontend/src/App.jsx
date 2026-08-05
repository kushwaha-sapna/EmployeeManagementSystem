









import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import EmployeeDashboard from './pages/EmployeeDashboard'; 
import Sidebar from './components/Sidebar';

export default function App() {
  const [user, setUser] = useState(null);
  // Shared state container hook to sync outer clicks inside individual panels
  const [empActiveTab, setEmpActiveTab] = useState('dashboard');

  useEffect(() => {
    const savedUser = localStorage.getItem('user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
  }, []);

  const handleLogout = () => {
    localStorage.clear();
    setUser(null);
  };

  return (
    <Router>
      <div className="flex bg-gray-100 min-h-screen w-full">
        
        {/* 💻 MAIN OUTER SIDEBAR ENGINE (Matching your exact left bar in image_c1d360.png) */}
        {user && user.role === 'employee' && (
          <div className="w-full lg:w-64 bg-slate-900 text-slate-100 flex flex-col justify-between shadow-xl z-10 min-h-screen shrink-0">
            <div>
              <div className="p-6 border-b border-slate-800 bg-slate-950/50 flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-[#2bb494] flex items-center justify-center font-black text-white shadow-md">E</div>
                <h1 className="text-xl font-extrabold tracking-tight text-white">Employee MS</h1>
              </div>
              
              <div className="p-4 bg-slate-800/40 mx-4 my-5 rounded-xl border border-slate-800/60 backdrop-blur-sm">
                <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">Logged in as:</p>
                <p className="font-bold text-md mt-0.5 text-slate-200 capitalize">{user?.name || 'Sapna'}</p>
                <span className="inline-block bg-blue-600 text-white text-[10px] font-extrabold px-2 py-0.5 rounded mt-1 uppercase tracking-wider">Employee</span>
              </div>

              <nav className="p-3 space-y-1">
                <button 
                  onClick={() => setEmpActiveTab('dashboard')} 
                  className={`w-full text-left px-4 py-3 rounded-xl text-sm font-semibold transition-all duration-200 flex items-center gap-3 ${empActiveTab === 'dashboard' ? 'bg-[#2bb494] text-white font-bold shadow-lg' : 'text-slate-400 hover:bg-slate-800/70 hover:text-slate-100'}`}
                >
                  <span>📊</span> Dashboard
                </button>
                <button 
                  onClick={() => setEmpActiveTab('profile')} 
                  className={`w-full text-left px-4 py-3 rounded-xl text-sm font-semibold transition-all duration-200 flex items-center gap-3 ${empActiveTab === 'profile' ? 'bg-[#2bb494] text-white font-bold shadow-lg' : 'text-slate-400 hover:bg-slate-800/70 hover:text-slate-100'}`}
                >
                  <span>👤</span> Profile Details
                </button>
                <button 
                  onClick={() => setEmpActiveTab('attendance-leaves')} 
                  className={`w-full text-left px-4 py-3 rounded-xl text-sm font-semibold transition-all duration-200 flex items-center gap-3 ${empActiveTab === 'attendance-leaves' ? 'bg-[#2bb494] text-white font-bold shadow-lg' : 'text-slate-400 hover:bg-slate-800/70 hover:text-slate-100'}`}
                >
                  <span>📅</span> Attendance & Leaves
                </button>
              </nav>
            </div>
            
            <div className="p-4 border-t border-slate-800/60 bg-slate-950/20">
              <button onClick={handleLogout} className="w-full bg-slate-800 hover:bg-red-600 border border-slate-700 hover:border-red-500 text-slate-300 hover:text-white py-2.5 px-4 rounded-xl font-bold text-xs tracking-wider uppercase transition-all duration-300 shadow-sm">
                Log Out
              </button>
            </div>
          </div>
        )}
        
        {/* RIGHT CORE CANVAS SWITCH ROUTER VIEWPORTS */}
        <div className="flex-1 min-w-0">
          <Routes>
            <Route path="/login" element={!user ? <Login setUser={setUser} /> : (
              user.role === 'admin' ? <Navigate to="/dashboard" /> : <Navigate to="/employee-dashboard" />
            )} />

            <Route path="/dashboard" element={user && user.role === 'admin' ? <Dashboard user={user} handleLogout={handleLogout} /> : <Navigate to="/login" />} />
            
            {/* Passing shared dynamic routing tab variable keys to child employee view */}
            <Route path="/employee-dashboard" element={user && user.role === 'employee' ? <EmployeeDashboard user={user} currentActiveTab={empActiveTab} /> : <Navigate to="/login" />} />
            
            <Route path="*" element={<Navigate to={user ? (user.role === 'admin' ? "/dashboard" : "/employee-dashboard") : "/login"} />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
}