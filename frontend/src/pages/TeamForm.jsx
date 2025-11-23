import { useState, useEffect } from "react";
import { useNavigate, useParams, useLocation } from "react-router-dom";
import API from "../services/api";

export default function TeamForm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();

  const [form, setForm] = useState({ name: "", description: "" });
  const [allEmployees, setAllEmployees] = useState([]);
  const [assigned, setAssigned] = useState([]);

  useEffect(() => {
    const fetchAllEmployees = async () => {
      try {
        const { data } = await API.get("/employee");
        setAllEmployees(data);
      } catch (err) {
        console.error(err);
      }
    };
    fetchAllEmployees();
  }, []);

  useEffect(() => {
    if (id) {
      const fetchTeam = async () => {
        try {
          const { data } = await API.get(`/team/${id}`);
          setForm({ name: data.name, description: data.description });

          const res = await API.get(`/team/${id}/employees`);
          setAssigned(res.data || []);
        } catch (err) {
          console.error(err);
        }
      };
      fetchTeam();
    }
  }, [id]);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (id) {
        await API.put(`/team/${id}`, form);
      } else {
        const { data } = await API.post("/team", form);
        navigate(`/teams/${data.id}`);
        return;
      }
      alert("Team info updated successfully!");
    } catch (err) {
      console.error(err);
    }
  };

  const handleAssign = async (employeeId) => {
    if (!id) return alert("Save the team first to assign employees");
    try {
      await API.post(`/team/${id}/assign`, { employeeId });
      const emp = allEmployees.find((e) => e.id === employeeId);
      setAssigned((prev) => [...prev, emp]);
    } catch (err) {
      console.error(err);
    }
  };

  const handleUnassign = async (employeeId) => {
    try {
      await API.post(`/team/${id}/unassign`, { employeeId });
      setAssigned((prev) => prev.filter((e) => e.id !== employeeId));
    } catch (err) {
      console.error(err);
    }
  };

  const assignedIds = assigned.map((e) => e.id);
  const unassignedEmployees = allEmployees.filter(
    (e) => !assignedIds.includes(e.id)
  );

  return (
    <div className="flex flex-col items-center p-10">
      <form
        className="bg-white p-8 rounded shadow-md w-full max-w-md mb-6"
        onSubmit={handleSubmit}
      >
        <h2 className="text-2xl font-bold mb-6 text-center">
          {id ? "Edit" : "Add"} Team
        </h2>
        <input
          className="w-full p-2 mb-4 border rounded"
          name="name"
          placeholder="Team Name"
          value={form.name}
          onChange={handleChange}
          required
        />
        <input
          className="w-full p-2 mb-4 border rounded"
          name="description"
          placeholder="Description"
          value={form.description}
          onChange={handleChange}
          required
        />
        <div className="flex gap-2">
          <button
            className="w-full bg-blue-500 text-white p-2 rounded hover:bg-blue-600"
            type="submit"
          >
            {id ? "Update Team Info" : "Create Team"}
          </button>
          {id && (
            <button
              type="button"
              className="w-full bg-green-500 text-white p-2 rounded hover:bg-green-600"
              onClick={() => navigate("/teams")}
            >
              Done / Assign Employees Only
            </button>
          )}
        </div>
      </form>

      {id && (
        <div className="w-full max-w-md bg-white p-6 rounded shadow">
          <h3 className="text-xl font-bold mb-4">Assign/Unassign Employees</h3>

          <div className="mb-2 font-semibold">Assigned Employees:</div>
          <ul className="mb-4">
            {assigned.length === 0 && (
              <li className="text-gray-500">No employees assigned</li>
            )}
            {assigned.map((emp) => (
              <li key={emp.id} className="flex justify-between mb-1">
                <span>
                  {emp.first_name} {emp.last_name}
                </span>
                <button
                  className="bg-red-500 text-white px-2 py-1 rounded"
                  onClick={() => handleUnassign(emp.id)}
                >
                  Unassign
                </button>
              </li>
            ))}
          </ul>

          <div className="mb-2 font-semibold">Available Employees:</div>
          <ul>
            {unassignedEmployees.length === 0 && (
              <li className="text-gray-500">No employees available</li>
            )}
            {unassignedEmployees.map((emp) => (
              <li key={emp.id} className="flex justify-between mb-1">
                <span>
                  {emp.first_name} {emp.last_name}
                </span>
                <button
                  className="bg-green-500 text-white px-2 py-1 rounded"
                  onClick={() => handleAssign(emp.id)}
                >
                  Assign
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
