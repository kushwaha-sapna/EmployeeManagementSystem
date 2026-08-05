import React, { useState, useEffect } from 'react';
import API from '../services/api';

export default function Dashboard({ user, handleLogout }) {
  // Navigation tabs variable context mapping
  const [activeTab, setActiveTab] = useState('dashboard');
  const [subView, setSubView] = useState('list'); // list, add, edit, view-details
  const [leaveFilter, setLeaveFilter] = useState('All');

  // MERN states management logic hooks
  const [employees, setEmployees] = useState([]);
  const [departments, setDepartments] = useState([]);
  const [leaves, setLeaves] = useState([]);
  const [attendanceLogs, setAttendanceLogs] = useState([]);

  // Form payload structures state variables mapping
  const [formData, setFormData] = useState({
    name: '', email: '', password: '', employeeId: '', dob: '',
    gender: 'Male', maritalStatus: 'Single', designation: '', department: '', salary: '', allowance: 0, deduction: 0
  });
  const [depName, setDepName] = useState('');
  const [targetId, setTargetId] = useState(null);
  const [selectedProfile, setSelectedProfile] = useState(null);

  // Settings module passwords states
  const [oldPassword, setOldPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  useEffect(() => {
    fetchSystemData();
  }, []);

  const fetchSystemData = async () => {
    try {
      const empRes = await API.get('/employees');
      const depRes = await API.get('/departments');
      const leaveRes = await API.get('/leaves/admin/all');
      const attRes = await API.get('/attendance/admin/all');

      setEmployees(empRes.data);
      setDepartments(depRes.data);
      setLeaves(leaveRes.data);
      setAttendanceLogs(attRes.data);
    } catch (err) { console.error("Error connecting with MERN components backend", err); }
  };

  const handleEmpSubmit = async (e) => {
    e.preventDefault();
    try {
      if (subView === 'add') {
        await API.post('/employees/add', formData);
        alert('Employee registered successfully! 👥');
      } else if (subView === 'edit') {
        await API.put(`/employees/${targetId}`, formData);
        alert('Employee configuration updated.');
      }
      setSubView('list');
      fetchSystemData();
    } catch (err) { alert('Operation submission failed.'); }
  };

  const handleDepSubmit = async (e) => {
    e.preventDefault();
    try {
      if (targetId) {
        await API.put(`/departments/${targetId}`, { depName });
      } else {
        await API.post('/departments/add', { depName });
      }
      setDepName(''); setTargetId(null); setSubView('list');
      fetchSystemData();
    } catch (err) { alert('Error saving department unit context.'); }
  };

  const updateLeave = async (id, status) => {
    await API.put(`/leaves/${id}`, { status });
    fetchSystemData();
  };

  const handleChangePassword = async (e) => {
    e.preventDefault();
    if (newPassword !== confirmPassword) return alert("Passwords fields aren't matches.");
    try {
      await API.put('/auth/change-password', { oldPassword, newPassword });
      alert('Security password synced!');
      setOldPassword(''); setNewPassword(''); setConfirmPassword('');
    } catch (err) { alert('Password verification failed.'); }
  };

  return (
    <div className="min-h-screen flex flex-col lg:flex-row bg-slate-50 font-sans">
      
      {/* 💻 IMAGE COMPONENT SIDEBAR DESIGN SYSTEM */}
      <div className="w-full lg:w-64 bg-slate-800 text-white flex flex-col justify-between border-r border-slate-700 min-h-screen">
        <div>
          <div className="p-5 border-b border-slate-700 bg-slate-900">
            <h1 className="text-2xl font-serif italic text-white flex items-center gap-2">Employee Management System</h1>
          </div>
          <div className="p-4 bg-slate-700/50 m-3 rounded-lg border border-slate-600">
            <p className="text-[11px] text-gray-400 font-bold uppercase tracking-widest">Context Identity</p>
            <p className="font-semibold text-sm mt-0.5 text-emerald-400 capitalize">Welcome, Admin</p>
          </div>
          <nav className="p-3 space-y-1">
            {[
              { id: 'dashboard', label: 'Dashboard', icon: '📊' },
              { id: 'employees', label: 'Employees', icon: '👥' },
              { id: 'departments', label: 'Departments', icon: '🏢' },
              { id: 'leaves', label: 'Leaves', icon: '📅' },
              { id: 'salary', label: 'Salary', icon: '💵' },
              { id: 'setting', label: 'Setting', icon: '⚙️' }
            ].map((tab) => (
              <button key={tab.id} onClick={() => { setActiveTab(tab.id); setSubView('list'); setTargetId(null); }}
                className={`w-full text-left p-3 rounded text-sm font-medium transition flex items-center gap-3 ${activeTab === tab.id ? 'bg-[#2bb494] text-white font-bold shadow-md' : 'text-gray-300 hover:bg-slate-700/60'}`}>
                <span>{tab.icon}</span>{tab.label}
              </button>
            ))}
          </nav>
        </div>
        <div className="p-4">
          <button onClick={handleLogout} className="w-full bg-[#1c5d4f] hover:bg-red-700 text-white py-2 px-4 rounded font-bold text-xs tracking-wider uppercase transition">Logout</button>
        </div>
      </div>

      {/* 🖥️ DYNAMIC RENDER CANVAS ENGINE AREA */}
      <div className="flex-1 flex flex-col">
        {/* Top navbar styling element block header representation context mapping */}
        <div className="bg-[#2bb494] px-8 py-4 flex justify-between items-center text-white shadow-sm font-medium">
          <span className="text-sm">Logged context: System Administrator Dashboard</span>
          <span className="bg-[#1c5d4f] px-3 py-1 rounded text-xs">Active Node Stable</span>
        </div>

        <div className="p-8 flex-1 overflow-y-auto">
          
          {/* ================= VIEW LAYER BLOCK 1: OVERVIEW METRICS ================= */}
          {activeTab === 'dashboard' && (
            <div className="space-y-8 animate-fadeIn">
              <h2 className="text-2xl font-bold text-slate-800 tracking-tight">Dashboard Overview</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-white rounded border flex shadow-sm"><div className="bg-[#2bb494] p-5 w-20 flex items-center justify-center text-white text-2xl">👥</div><div className="p-4 flex flex-col justify-center"><p className="text-gray-400 text-xs font-bold uppercase">Total Employees</p><p className="text-2xl font-bold mt-0.5 text-slate-800">{employees.length}</p></div></div>
                <div className="bg-white rounded border flex shadow-sm"><div className="bg-[#e4ad15] p-5 w-20 flex items-center justify-center text-white text-2xl">🏢</div><div className="p-4 flex flex-col justify-center"><p className="text-gray-400 text-xs font-bold uppercase">Total Departments</p><p className="text-2xl font-bold mt-0.5 text-slate-800">{departments.length}</p></div></div>
                <div className="bg-white rounded border flex shadow-sm"><div className="bg-[#c9182b] p-5 w-20 flex items-center justify-center text-white text-2xl">💵</div><div className="p-4 flex flex-col justify-center"><p className="text-gray-400 text-xs font-bold uppercase">Monthly Pay</p><p className="text-2xl font-bold mt-0.5 text-slate-800">₹{employees.reduce((acc,curr)=>acc+(curr.salary||0),0).toLocaleString('en-IN')}</p></div></div>
              </div>
              <h3 className="text-xl font-bold text-slate-700 text-center pt-4">Leave Details Status Monitoring</h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="bg-white p-4 border rounded shadow-sm text-center border-t-4 border-t-slate-400"><p className="text-gray-500 font-medium text-xs">Leave Applied</p><p className="text-xl font-black mt-1">{leaves.length}</p></div>
                <div className="bg-white p-4 border rounded shadow-sm text-center border-t-4 border-t-green-500"><p className="text-green-600 font-medium text-xs">Leave Approved</p><p className="text-xl font-black mt-1 text-green-600">{leaves.filter(l=>l.status==='Approved').length}</p></div>
                <div className="bg-white p-4 border rounded shadow-sm text-center border-t-4 border-t-yellow-500"><p className="text-yellow-600 font-medium text-xs">Leave Pending</p><p className="text-xl font-black mt-1 text-yellow-600">{leaves.filter(l=>l.status==='Pending').length}</p></div>
                <div className="bg-white p-4 border rounded shadow-sm text-center border-t-4 border-t-red-500"><p className="text-red-600 font-medium text-xs">Leave Rejected</p><p className="text-xl font-black mt-1 text-red-600">{leaves.filter(l=>l.status==='Rejected').length}</p></div>
              </div>
            </div>
          )}

          {/* ================= VIEW LAYER BLOCK 2: MANAGE EMPLOYEES CORE ================= */}
          {activeTab === 'employees' && (
            <div className="bg-white p-6 rounded border shadow-sm space-y-6">
              {subView === 'list' && (
                <>
                  <div className="flex justify-between items-center border-b pb-4">
                    <h2 className="text-xl font-bold text-slate-700">Manage Employees</h2>
                    <button onClick={() => setSubView('add')} className="bg-[#2bb494] hover:bg-[#1d8269] text-white px-4 py-2 text-xs font-bold rounded shadow transition">Add New Employee</button>
                  </div>
                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse text-xs">
                      <thead>
                        <tr className="bg-gray-100 font-bold text-gray-600 uppercase border-b"><th className="p-3">S No</th><th className="p-3">Image</th><th className="p-3">Name</th><th className="p-3">DOB</th><th className="p-3">Department</th><th className="p-3 text-center">Action</th></tr>
                      </thead>
                      <tbody className="divide-y text-slate-700">
                        {employees.map((emp, i) => (
                          <tr key={emp._id} className="hover:bg-gray-50/80">
                            <td className="p-3 font-semibold">{i + 1}</td>
                            <td className="p-3"><div className="w-8 h-8 rounded-full bg-slate-200 border flex items-center justify-center text-sm font-bold">👤</div></td>
                            <td className="p-3 font-bold"><div>{emp.name}</div><div className="text-[10px] text-gray-400 font-mono font-normal">{emp.email}</div></td>
                            <td className="p-3">{emp.dob || 'N/A'}</td>
                            <td className="p-3 font-medium uppercase text-teal-600">{emp.department?.depName || 'Unassigned'}</td>
                            <td className="p-3 flex justify-center gap-1.5">
                              <button onClick={() => { setSelectedProfile(emp); setSubView('view-details'); }} className="bg-blue-500 text-white px-3 py-1 rounded font-bold hover:bg-blue-600 transition">View</button>
                              <button onClick={() => { setTargetId(emp._id); setFormData(emp); setSubView('edit'); }} className="bg-green-500 text-white px-3 py-1 rounded font-bold hover:bg-green-600 transition">Edit</button>
                              <button onClick={() => setActiveTab('salary')} className="bg-yellow-500 text-white px-3 py-1 rounded font-bold hover:bg-yellow-600 transition">Salary</button>
                              <button onClick={() => setActiveTab('leaves')} className="bg-red-400 text-white px-3 py-1 rounded font-bold hover:bg-red-500 transition">Leave</button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </>
              )}

              {/* DYNAMIC SUBVIEW FORM FROM MAPPED IMAGES: Add/Edit Employee Form layout */}
              {(subView === 'add' || subView === 'edit') && (
                <form onSubmit={handleEmpSubmit} className="max-w-4xl mx-auto space-y-5 p-2">
                  <h2 className="text-xl font-bold border-b pb-2 text-slate-700">{subView === 'add' ? 'Add New Employee' : 'Edit Employee Profile'}</h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                    <div><label className="block text-gray-600 font-bold mb-1">Name</label><input type="text" required placeholder="Insert Name" value={formData.name} onChange={e=>setFormData({...formData, name: e.target.value})} className="w-full p-2.5 border rounded focus:outline-[#2bb494]" /></div>
                    <div><label className="block text-gray-600 font-bold mb-1">Email</label><input type="email" required placeholder="Insert Email" value={formData.email} onChange={e=>setFormData({...formData, email: e.target.value})} className="w-full p-2.5 border rounded focus:outline-[#2bb494]" /></div>
                    <div><label className="block text-gray-600 font-bold mb-1">Employee ID</label><input type="text" required placeholder="Employee ID" value={formData.employeeId} onChange={e=>setFormData({...formData, employeeId: e.target.value})} className="w-full p-2.5 border rounded focus:outline-[#2bb494]" /></div>
                    <div><label className="block text-gray-600 font-bold mb-1">Date of Birth</label><input type="date" required value={formData.dob} onChange={e=>setFormData({...formData, dob: e.target.value})} className="w-full p-2.5 border rounded focus:outline-[#2bb494]" /></div>
                    <div><label className="block text-gray-600 font-bold mb-1">Gender</label><select value={formData.gender} onChange={e=>setFormData({...formData, gender: e.target.value})} className="w-full p-2.5 border bg-white rounded focus:outline-[#2bb494]"><option value="Male">Male</option><option value="Female">Female</option></select></div>
                    <div><label className="block text-gray-600 font-bold mb-1">Marital Status</label><select value={formData.maritalStatus} onChange={e=>setFormData({...formData, maritalStatus: e.target.value})} className="w-full p-2.5 border bg-white rounded focus:outline-[#2bb494]"><option value="Single">Single</option><option value="Married">Married</option></select></div>
                    <div><label className="block text-gray-600 font-bold mb-1">Designation</label><input type="text" required placeholder="Designation" value={formData.designation} onChange={e=>setFormData({...formData, designation: e.target.value})} className="w-full p-2.5 border rounded focus:outline-[#2bb494]" /></div>
                    <div><label className="block text-gray-600 font-bold mb-1">Department</label><select required value={formData.department} onChange={e=>setFormData({...formData, department: e.target.value})} className="w-full p-2.5 border bg-white rounded focus:outline-[#2bb494]"><option value="">Select Department</option>{departments.map(d=><option key={d._id} value={d._id}>{d.depName}</option>)}</select></div>
                    <div><label className="block text-gray-600 font-bold mb-1">Salary Base Amount</label><input type="number" required placeholder="Salary" value={formData.salary} onChange={e=>setFormData({...formData, salary: e.target.value})} className="w-full p-2.5 border rounded focus:outline-[#2bb494]" /></div>
                    {subView === 'add' && <div><label className="block text-gray-600 font-bold mb-1">Password</label><input type="password" required placeholder="******" value={formData.password} onChange={e=>setFormData({...formData, password: e.target.value})} className="w-full p-2.5 border rounded focus:outline-[#2bb494]" /></div>}
                  </div>
                  <div className="flex gap-2 pt-4"><button type="submit" className="bg-[#2bb494] text-white px-6 py-2 rounded text-xs font-bold uppercase tracking-wider">{subView === 'add' ? 'Create Profile' : 'Update Employee'}</button><button type="button" onClick={()=>setSubView('list')} className="bg-gray-300 text-gray-700 px-6 py-2 rounded text-xs font-bold uppercase tracking-wider">Cancel</button></div>
                </form>
              )}

              {/* DYNAMIC IMAGE PROFILE TARGET DETAILS VIEW */}
              {subView === 'view-details' && selectedProfile && (
                <div className="max-w-2xl mx-auto p-4 space-y-6 text-slate-800 animate-fadeIn">
                  <h2 className="text-2xl font-bold border-b pb-2 text-center text-slate-700">Employee Details Overview</h2>
                  <div className="flex flex-col md:flex-row items-center gap-8 bg-gray-50 p-6 rounded border">
                    <div className="w-36 h-36 rounded-full border-4 border-[#2bb494] overflow-hidden bg-white flex items-center justify-center text-4xl shadow-md">👤</div>
                    <div className="space-y-2.5 text-base">
                      <p><strong>Name:</strong> {selectedProfile.name}</p>
                      <p><strong>Employee ID:</strong> <span className="font-mono text-teal-600 font-bold">{selectedProfile.employeeId}</span></p>
                      <p><strong>Date of Birth:</strong> {selectedProfile.dob}</p>
                      <p><strong>Gender / Status:</strong> {selectedProfile.gender} / {selectedProfile.maritalStatus}</p>
                      <p><strong>Department Unit:</strong> <span className="uppercase text-xs bg-gray-200 border px-2 py-0.5 font-bold rounded">{selectedProfile.department?.depName}</span></p>
                    </div>
                  </div>
                  <div className="text-center"><button onClick={()=>setSubView('list')} className="bg-[#2bb494] text-white px-5 py-2 font-bold rounded text-xs">Back To List</button></div>
                </div>
              )}
            </div>
          )}

          {/* ================= VIEW LAYER BLOCK 3: MANAGE DEPARTMENTS ================= */}
          {activeTab === 'departments' && (
            <div className="bg-white p-6 rounded border shadow-sm space-y-6">
              <div className="flex justify-between items-center border-b pb-4">
                <h2 className="text-xl font-bold text-slate-700">Manage Departments</h2>
                <button onClick={() => { setSubView(subView === 'add' ? 'list' : 'add'); setDepName(''); setTargetId(null); }} className="bg-[#2bb494] text-white px-4 py-2 text-xs font-bold rounded shadow">{subView === 'add' ? 'View Departments' : 'Add New Department'}</button>
              </div>

              {subView === 'list' ? (
                <table className="w-full text-left text-xs border-collapse">
                  <thead><tr className="bg-gray-100 border-b font-bold text-gray-600 uppercase"><th className="p-3">S No</th><th className="p-3">Department Name</th><th className="p-3 text-right">Action Operations</th></tr></thead>
                  <tbody className="divide-y text-slate-700">
                    {departments.map((d, idx) => (
                      <tr key={d._id} className="hover:bg-gray-50">
                        <td className="p-3 font-semibold">{idx + 1}</td>
                        <td className="p-3 font-bold uppercase tracking-wide">{d.depName}</td>
                        <td className="p-3 text-right space-x-2">
                          <button onClick={() => { setTargetId(d._id); setDepName(d.depName); setSubView('add'); }} className="bg-green-500 text-white px-3 py-1 rounded font-bold">Edit</button>
                          <button onClick={async () => { if (window.confirm('Delete department?')) { await API.delete(`/departments/${d._id}`); fetchSystemData(); } }} className="bg-red-500 text-white px-3 py-1 rounded font-bold">Delete</button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              ) : (
                <form onSubmit={handleDepSubmit} className="max-w-md space-y-4 pt-2">
                  <div><label className="block text-gray-600 font-bold mb-1 text-xs">Department Title</label><input type="text" required placeholder="e.g. Database, Logistic" value={depName} onChange={e=>setDepName(e.target.value)} className="w-full p-2.5 border rounded text-xs focus:outline-[#2bb494]" /></div>
                  <button type="submit" className="bg-[#2bb494] text-white px-5 py-2 font-bold rounded text-xs uppercase tracking-wide">{targetId ? 'Save Configurations' : 'Deploy Unit'}</button>
                </form>
              )}
            </div>
          )}

          {/* ================= VIEW LAYER BLOCK 4: MANAGE LEAVES REQUESTS ARCHITECTURE ================= */}
          {activeTab === 'leaves' && (
            <div className="bg-white p-6 rounded border shadow-sm space-y-6">
              <div className="flex justify-between items-center border-b pb-2">
                <h2 className="text-xl font-bold text-slate-700">Manage Leaves</h2>
                <div className="flex gap-1.5 bg-gray-100 p-1 rounded border">
                  {['All', 'Pending', 'Approved', 'Rejected'].map(f => (
                    <button key={f} onClick={() => setLeaveFilter(f)} className={`px-3 py-1 text-xs font-semibold rounded ${leaveFilter === f ? 'bg-[#2bb494] text-white font-bold shadow' : 'text-gray-600 hover:text-black'}`}>{f}</button>
                  ))}
                </div>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs border-collapse">
                  <thead>
                    <tr className="bg-gray-100 font-bold text-gray-600 border-b"><th className="p-3">S No</th><th className="p-3">Emp ID</th><th className="p-3">Name</th><th className="p-3">Leave Type</th><th className="p-3">Department</th><th className="p-3">Status</th><th className="p-3 text-right">Action</th></tr>
                  </thead>
                  <tbody className="divide-y text-slate-700">
                    {leaves.filter(l => leaveFilter === 'All' || l.status === leaveFilter).map((leave, index) => (
                      <tr key={leave._id} className="hover:bg-gray-50">
                        <td className="p-3 font-semibold">{index + 1}</td>
                        <td className="p-3 font-mono font-bold text-teal-600">{leave.employeeId?.employeeId || 'emp000'}</td>
                        <td className="p-3 capitalize font-medium">{leave.employeeId?.name || 'Deleted staff'}</td>
                        <td className="p-3">{leave.leaveType}</td>
                        <td className="p-3 uppercase text-[11px] font-semibold text-slate-400">{leave.employeeId?.department?.depName || 'N/A'}</td>
                        <td className="p-3"><span className={`px-2 py-0.5 rounded text-[10px] font-extrabold uppercase ${leave.status === 'Approved' ? 'bg-green-100 text-green-700' : leave.status === 'Rejected' ? 'bg-red-100 text-red-700' : 'bg-yellow-100 text-yellow-700'}`}>{leave.status}</span></td>
                        <td className="p-3 text-right">
                          {leave.status === 'Pending' ? (
                            <div className="space-x-1">
                              <button onClick={() => updateLeave(leave._id, 'Approved')} className="bg-[#2bb494] text-white px-2.5 py-1 rounded font-bold">Approve</button>
                              <button onClick={() => updateLeave(leave._id, 'Rejected')} className="bg-red-500 text-white px-2.5 py-1 rounded font-bold">Reject</button>
                            </div>
                          ) : <span className="text-gray-400 italic">Action Handled</span>}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* ================= VIEW LAYER BLOCK 5: COMPENSATION SALARY HISTORY ================= */}
          {activeTab === 'salary' && (
            <div className="bg-white p-6 rounded border shadow-sm space-y-6">
              <h2 className="text-xl font-bold border-b pb-4 text-slate-700 text-center">Salary History Tracking</h2>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs border-collapse">
                  <thead>
                    <tr className="bg-gray-100 font-bold text-gray-600 uppercase border-b"><th className="p-3">SNo</th><th className="p-3">Emp ID</th><th className="p-3">Salary Base</th><th className="p-3">Allowance</th><th className="p-3">Deduction</th><th className="p-3">Total Consolidated</th><th className="p-3">Pay Config Status</th></tr>
                  </thead>
                  <tbody className="divide-y font-medium text-slate-700">
                    {employees.map((emp, idx) => {
                      const totalCalculated = (emp.salary || 0) + (emp.allowance || 0) - (emp.deduction || 0);
                      return (
                        <tr key={emp._id} className="hover:bg-gray-50">
                          <td className="p-3 font-semibold">{idx + 1}</td>
                          <td className="p-3 font-mono font-bold text-slate-800">{emp.employeeId}</td>
                          <td className="p-3">₹{emp.salary?.toLocaleString('en-IN')}</td>
                          <td className="p-3 text-green-600">+₹{emp.allowance || 0}</td>
                          <td className="p-3 text-red-500">-₹{emp.deduction || 0}</td>
                          <td className="p-3 text-slate-900 font-black">₹{totalCalculated.toLocaleString('en-IN')}</td>
                          <td className="p-3"><span className="bg-green-100 text-green-800 text-[10px] uppercase font-extrabold px-2 py-0.5 rounded">Disbursed Standard</span></td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* ================= VIEW LAYER BLOCK 6: SETTINGS OPERATION FORM ================= */}
          {activeTab === 'setting' && (
            <div className="bg-white p-6 rounded border shadow-sm max-w-lg mx-auto">
              <h2 className="text-xl font-bold border-b pb-3 text-slate-700">Change Password</h2>
              <form onSubmit={handleChangePassword} className="space-y-4 pt-4 text-xs">
                <div><label className="block text-gray-600 font-bold mb-1">Old Password</label><input type="password" required placeholder="Change Password" value={oldPassword} onChange={e=>setOldPassword(e.target.value)} className="w-full p-2.5 border rounded focus:outline-[#2bb494]" /></div>
                <div><label className="block text-gray-600 font-bold mb-1">New Password</label><input type="password" required placeholder="New Password" value={newPassword} onChange={e=>setNewPassword(e.target.value)} className="w-full p-2.5 border rounded focus:outline-[#2bb494]" /></div>
                <div><label className="block text-gray-600 font-bold mb-1">Confirm Password</label><input type="password" required placeholder="Confirm Password" value={confirmPassword} onChange={e=>setConfirmPassword(e.target.value)} className="w-full p-2.5 border rounded focus:outline-[#2bb494]" /></div>
                <button type="submit" className="bg-[#2bb494] hover:bg-[#1a745e] text-white font-bold py-2.5 px-6 rounded transition shadow-sm uppercase tracking-wide">Change Password</button>
              </form>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}



