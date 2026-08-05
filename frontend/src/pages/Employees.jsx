import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import API from "../services/api";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";

const Employees = () => {
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  useEffect(() => {
    fetchEmployees();
  }, []);

  const fetchEmployees = async () => {
    try {
      const { data } = await API.get("/employees");
      setEmployees(data.employees || data || []);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  const deleteEmployee = async (id) => {
    const confirmDelete = window.confirm("Delete Employee?");

    if (!confirmDelete) return;

    try {
      await API.delete(`/employees/${id}`);
      fetchEmployees();
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="flex">
      <Sidebar />

      <div className="flex-1">
        <Navbar />

        <div className="p-6">
          <h1 className="text-3xl font-bold mb-5">
            Employees
          </h1>

          <div className="flex justify-between items-center mb-5">
            <input
              type="text"
              placeholder="Search Employee..."
              className="border p-3 rounded w-80"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />

            <Link
              to="/employees/add"
              className="bg-blue-600 text-white px-5 py-3 rounded"
            >
              Add Employee
            </Link>
          </div>

          {loading ? (
            <h2 className="text-center py-10 text-gray-500">
              Loading...
            </h2>
          ) : (
            <div className="bg-white shadow rounded-xl overflow-hidden">
              <table className="w-full">
                <thead>
                  <tr className="bg-slate-100">
                    <th className="p-3 text-left">Name</th>
                    <th className="p-3 text-left">Email</th>
                    <th className="p-3 text-left">Phone</th>
                    <th className="p-3 text-left">Department</th>
                    <th className="p-3 text-left">Salary</th>
                    <th className="p-3 text-left">Actions</th>
                  </tr>
                </thead>

                <tbody>
                  {employees
                    .filter((emp) =>
                      (
                        emp.name +
                        emp.email +
                        emp.department
                      )
                        .toLowerCase()
                        .includes(search.toLowerCase())
                    )
                    .map((emp) => (
                      <tr key={emp._id} className="border-b">
                        <td className="p-3">{emp.name}</td>
                        <td className="p-3">{emp.email}</td>
                        <td className="p-3">{emp.phone}</td>
                        <td className="p-3">{emp.department}</td>
                        <td className="p-3">₹{emp.salary}</td>

                        <td className="p-3">
                          <Link
                            to={`/employees/edit/${emp._id}`}
                            className="bg-green-500 text-white px-3 py-1 rounded mr-2"
                          >
                            Edit
                          </Link>

                          <button
                            onClick={() => deleteEmployee(emp._id)}
                            className="bg-red-500 text-white px-3 py-1 rounded"
                          >
                            Delete
                          </button>
                        </td>
                      </tr>
                    ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Employees;