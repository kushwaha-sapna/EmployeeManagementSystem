




import React, { useState, useEffect } from 'react';
import API from '../services/api';

export default function EmployeeDashboard({ user, currentActiveTab }) {
  const [reason, setReason] = useState('');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [myLeaves, setMyLeaves] = useState([]);
  const [attendanceToday, setAttendanceToday] = useState('Not Marked');

  useEffect(() => {
    fetchDashboardTelemetry();
  }, [currentActiveTab]); // Dependency array track values dynamically on side click updates

  const fetchDashboardTelemetry = async () => {
    try {
      // 📑 FIXED: URL path ko backend endpoint router se match kiya (/leaves/my-leaves)
      const { data } = await API.get('/leaves/my-leaves');
      setMyLeaves(data);

      const attRes = await API.get('/attendance/employee/today');
      if (attRes.data && attRes.data.status) {
        setAttendanceToday(attRes.data.status);
      }
    } catch (err) {
      console.error("Dashboard engine failed to fetch parameters", err);
    }
  };

  const handleMarkAttendance = async () => {
    try {
      const res = await API.post('/attendance/mark');
      alert(`Success: ${res.data.message}`);
      setAttendanceToday('Present'); 
      fetchDashboardTelemetry();
    } catch (err) {
      if (err.response?.data?.message?.includes('already marked')) {
        setAttendanceToday('Present');
      }
      alert(err.response?.data?.message || 'Error marking attendance');
    }
  };

  const handleLeaveSubmit = async (e) => {
    e.preventDefault();
    try {
      await API.post('/leaves/apply', {
        leaveType: 'General Leave',
        startDate,
        endDate,
        description: reason,
      });
      alert('Leave Application Forwarded to Admin! 🚀');
      setReason(''); setStartDate(''); setEndDate('');
      fetchDashboardTelemetry();
    } catch (err) {
      alert(err.response?.data?.message || 'Application error');
    }
  };

  return (
    <div className="flex-1 flex flex-col min-w-0 bg-[#f8fafc] min-h-screen font-sans antialiased w-full">
      
      {/* Top Header Row Panel Navbar */}
      <div className="bg-white border-b border-slate-200 px-8 py-5 flex justify-between items-center shadow-sm">
        <h1 className="text-xl font-extrabold text-slate-800 tracking-tight">Staff Portal Workspace</h1>
        <span className="bg-emerald-50 border border-emerald-200 text-emerald-700 px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1.5">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>Employee Session Active
        </span>
      </div>

      <div className="p-8 max-w-[1600px] w-full mx-auto space-y-8">
        
        {/* ================= VIEW SECTION 1: DASHBOARD MAIN TAB ================= */}
        {currentActiveTab === 'dashboard' && (
          <div className="space-y-6 animate-fadeIn">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 bg-white p-6 rounded-2xl border border-slate-200/60 shadow-sm items-center">
              <div className="md:col-span-2">
                <h2 className="text-2xl font-black text-slate-800">Welcome Back, {user?.name || 'Sapna'}! 👋</h2>
                <p className="text-sm text-slate-400 mt-1">Mark Your Attendence</p>
              </div>
              
              <div className="bg-slate-50 p-4 border border-slate-200 rounded-xl text-center flex flex-col items-center justify-center gap-2">
                <div>
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Today Attendance Log</p>
                  <p className={`text-lg font-black ${attendanceToday === 'Present' ? 'text-green-600' : 'text-amber-500 animate-pulse'}`}>{attendanceToday}</p>
                </div>
                {attendanceToday !== 'Present' && (
                  <button 
                    onClick={handleMarkAttendance} 
                    className="w-full bg-[#2bb494] hover:bg-[#1f876f] text-white font-bold py-2 px-4 rounded-xl transition text-xs uppercase tracking-wider shadow-sm"
                  >
                    Mark Present Today
                  </button>
                )}
              </div>
            </div>
          </div>
        )}

        {/* ================= VIEW SECTION 2: PROFILE PROFILE DETAILS CARD ================= */}
        {currentActiveTab === 'profile' && (
          <div className="max-w-2xl mx-auto bg-white rounded-2xl border border-slate-200/60 shadow-sm overflow-hidden animate-fadeIn">
            <div className="bg-gradient-to-r from-slate-800 to-slate-900 p-6 flex flex-col items-center text-center text-white">
              <div className="w-20 h-20 rounded-full bg-white/10 border-4 border-white/20 flex items-center justify-center text-3xl font-bold shadow-inner mb-3">👤</div>
              <h2 className="text-lg font-black capitalize tracking-tight">{user?.name}</h2>
              <p className="text-xs text-[#2bb494] font-semibold uppercase tracking-widest mt-0.5">{user?.designation || 'Developer'}</p>
            </div>

            <div className="p-6 space-y-4 text-xs text-slate-600">
              <div className="flex justify-between items-center border-b pb-2 border-slate-50">
                <span className="font-bold text-slate-400">Employee ID</span>
                <span className="font-mono bg-teal-50 border border-teal-100 text-teal-700 font-bold px-2 py-0.5 rounded-md">{user?.employeeId || '1'}</span>
              </div>
              <div className="flex justify-between items-center border-b pb-2 border-slate-50">
                <span className="font-bold text-slate-400">Department Unit</span>
                <span className="uppercase font-extrabold bg-slate-100 text-slate-700 px-2 py-0.5 border rounded-md">{user?.department?.depName || 'Frontend'}</span>
              </div>
              <div className="flex justify-between items-center border-b pb-2 border-slate-50">
                <span className="font-bold text-slate-400">Email Reference</span>
                <span className="font-medium text-slate-800">{user?.email}</span>
              </div>
              <div className="flex justify-between items-center border-b pb-2 border-slate-50">
                <span className="font-bold text-slate-400">Date of Birth</span>
                <span className="text-slate-800">{user?.dob || '2001-06-05'}</span>
              </div>
              
              <div className="mt-4 bg-slate-50/80 border border-slate-200/50 rounded-xl p-4 space-y-2">
                <p className="text-[10px] font-bold uppercase text-slate-400 tracking-wider mb-1">Compensation Details</p>
                <div className="flex justify-between text-slate-500"><span>Basic Base Salary:</span><span className="font-semibold text-slate-800">₹{user?.salary?.toLocaleString('en-IN') || '30,00,000'}</span></div>
                <div className="flex justify-between text-slate-500"><span>Allowances (+):</span><span className="font-semibold text-emerald-600">₹{user?.allowance || 0}</span></div>
                <div className="flex justify-between text-slate-500"><span>Deductions (-):</span><span className="font-semibold text-rose-500">₹{user?.deduction || 0}</span></div>
              </div>
            </div>
          </div>
        )}

        {/* ================= VIEW SECTION 3: ATTENDANCE & LEAVES APPLICATION PANELS ================= */}
        {currentActiveTab === 'attendance-leaves' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start animate-fadeIn">
            {/* Form wrapper */}
            <div className="bg-white p-6 rounded-2xl border border-slate-200/60 shadow-sm">
              <h2 className="text-md font-bold mb-4 border-b pb-2 text-slate-700">Request Leave Absence</h2>
              <form onSubmit={handleLeaveSubmit} className="space-y-4 text-xs">
                <div>
                  <label className="block text-slate-500 font-bold mb-1.5">Reason for Absence</label>
                  <input type="text" placeholder="e.g. Urgent family emergency at hometown" value={reason} onChange={(e) => setReason(e.target.value)} required className="w-full p-3 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#2bb494]/30" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-slate-500 font-bold block mb-1.5">Start Date</label>
                    <input type="date" value={startDate} onChange={(e) => setStartDate(e.target.value)} required className="w-full p-3 border border-slate-200 rounded-xl focus:outline-[#2bb494]" />
                  </div>
                  <div>
                    <label className="text-slate-500 font-bold block mb-1.5">End Date</label>
                    <input type="date" value={endDate} onChange={(e) => setEndDate(e.target.value)} required className="w-full p-3 border border-slate-200 rounded-xl focus:outline-[#2bb494]" />
                  </div>
                </div>
                <button type="submit" className="w-full bg-[#2bb494] hover:bg-[#1d8a70] text-white py-3.5 rounded-xl font-bold uppercase tracking-wider shadow-md transition-all">Submit Application</button>
              </form>
            </div>

            {/* Table wrapper ledger records */}
            <div className="bg-white p-6 rounded-2xl border border-slate-200/60 shadow-sm space-y-4">
              <h2 className="text-md font-bold border-b pb-2 text-slate-700">My Leave Requests Log Ledger</h2>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs border-collapse">
                  <thead>
                    <tr className="bg-slate-50 font-bold text-slate-500 border-b border-slate-100 uppercase tracking-wider">
                      <th className="p-3 rounded-l-xl">Reason</th>
                      <th className="p-3">Duration</th>
                      <th className="p-3 rounded-r-xl text-center">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 text-slate-700 font-medium">
                    {myLeaves.length === 0 ? (
                      <tr><td colSpan="3" className="p-4 text-center text-slate-400 italic">No leaves logs synced.</td></tr>
                    ) : (
                      myLeaves.map((leave) => (
                        <tr key={leave._id} className="hover:bg-slate-50/40 transition-colors">
                          <td className="p-3 text-slate-800 font-bold truncate max-w-[120px]">{leave.description}</td>
                          <td className="p-3 font-mono text-slate-400 text-[10px]">{leave.startDate} to {leave.endDate}</td>
                          <td className="p-3 text-center">
                            <span className={`px-2 py-0.5 rounded-md text-[9px] font-black uppercase tracking-wider border ${leave.status === 'Approved' ? 'bg-green-50 border-green-200 text-green-700' : leave.status === 'Rejected' ? 'bg-rose-50 border-rose-200 text-rose-700' : 'bg-amber-50 border-amber-200 text-amber-700'}`}>{leave.status}</span>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}