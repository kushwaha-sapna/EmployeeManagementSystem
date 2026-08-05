import { useState } from "react";
import { useNavigate } from "react-router-dom";

import API from "../services/api";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";

const AddEmployee = () => {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    department: "",
    designation: "",
    salary: "",
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]:
        e.target.value,
    });
  };

  const submitHandler = async (e) => {
    e.preventDefault();

    try {
      await API.post(
        "/employees",
        form
      );

      alert(
        "Employee Added Successfully"
      );

      navigate("/employees");
    } catch (error) {
      alert(
        error.response?.data?.message
      );
    }
  };

  return (
    <div className="flex">
      <Sidebar />

      <div className="flex-1">
        <Navbar />

        <div className="p-6">

          <h1 className="text-3xl font-bold mb-5">
            Add Employee
          </h1>

          <form
            onSubmit={submitHandler}
            className="bg-white p-6 rounded-xl shadow"
          >
            <input
              type="text"
              name="name"
              placeholder="Name"
              className="w-full border p-3 mb-3"
              onChange={handleChange}
            />

            <input
              type="email"
              name="email"
              placeholder="Email"
              className="w-full border p-3 mb-3"
              onChange={handleChange}
            />

            <input
              type="text"
              name="phone"
              placeholder="Phone"
              className="w-full border p-3 mb-3"
              onChange={handleChange}
            />

            <input
              type="text"
              name="department"
              placeholder="Department"
              className="w-full border p-3 mb-3"
              onChange={handleChange}
            />

            <input
              type="text"
              name="designation"
              placeholder="Designation"
              className="w-full border p-3 mb-3"
              onChange={handleChange}
            />

            <input
              type="number"
              name="salary"
              placeholder="Salary"
              className="w-full border p-3 mb-3"
              onChange={handleChange}
            />

            <button className="bg-blue-600 text-white px-6 py-3 rounded">
              Add Employee
            </button>

          </form>

        </div>
      </div>
    </div>
  );
};

export default AddEmployee;