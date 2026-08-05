import {
  useEffect,
  useState
} from "react";

import {
  useParams,
  useNavigate
} from "react-router-dom";

import API from "../services/api";

import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";

const EditEmployee = () => {

  const { id } = useParams();

  const navigate = useNavigate();

  const [form, setForm] =
    useState({});

  useEffect(() => {

    fetchEmployee();

  }, []);

  const fetchEmployee =
    async () => {

      const { data } =
        await API.get(
          `/employees/${id}`
        );

      setForm(data.employee);
    };

  const handleChange = (e) => {

    setForm({
      ...form,
      [e.target.name]:
        e.target.value,
    });

  };

  const updateEmployee =
    async (e) => {

      e.preventDefault();

      await API.put(
        `/employees/${id}`,
        form
      );

      alert(
        "Employee Updated"
      );

      navigate("/employees");
    };

  return (
    <div className="flex">

      <Sidebar />

      <div className="flex-1">

        <Navbar />

        <div className="p-6">

          <h1 className="text-3xl font-bold mb-5">
            Edit Employee
          </h1>

          <form
            onSubmit={updateEmployee}
            className="bg-white p-6 rounded-xl shadow"
          >

            <input
              type="text"
              name="name"
              value={
                form.name || ""
              }
              onChange={handleChange}
              className="w-full border p-3 mb-3"
            />

            <input
              type="email"
              name="email"
              value={
                form.email || ""
              }
              onChange={handleChange}
              className="w-full border p-3 mb-3"
            />

            <input
              type="text"
              name="phone"
              value={
                form.phone || ""
              }
              onChange={handleChange}
              className="w-full border p-3 mb-3"
            />

            <button className="bg-green-600 text-white px-6 py-3 rounded">
              Update Employee
            </button>

          </form>

        </div>

      </div>

    </div>
  );
};

export default EditEmployee;