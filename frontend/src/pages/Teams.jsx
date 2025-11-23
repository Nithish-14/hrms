import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import API from "../services/api";

export default function Teams() {
  const [teams, setTeams] = useState([]);
  const location = useLocation();

  const fetchTeams = async () => {
    try {
      const { data } = await API.get("/team");
      setTeams(data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchTeams();
  }, [location]);

  const handleDelete = async (id) => {
    if (!confirm("Are you sure you want to delete this team?")) return;
    try {
      await API.delete(`/team/${id}`);
      fetchTeams();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="p-10">
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-2xl font-bold">Teams</h1>
        <Link
          className="bg-green-500 text-white px-4 py-2 rounded"
          to="/teams/new"
        >
          Add Team
        </Link>
      </div>

      <table className="w-full table-auto border-collapse">
        <thead>
          <tr className="bg-gray-200">
            <th className="border px-4 py-2">Name</th>
            <th className="border px-4 py-2">Description</th>
            <th className="border px-4 py-2">Employees</th>
            <th className="border px-4 py-2">Actions</th>
          </tr>
        </thead>
        <tbody>
          {teams.map((team) => (
            <tr key={team.id}>
              <td className="border px-4 py-2">{team.name}</td>
              <td className="border px-4 py-2">{team.description}</td>
              <td className="border px-4 py-2">{team.employeeCount}</td>
              <td className="border px-4 py-2">
                <Link
                  className="bg-blue-500 text-white px-2 py-1 rounded mr-2"
                  to={`/teams/${team.id}`}
                >
                  Edit
                </Link>
                <button
                  className="bg-red-500 text-white px-2 py-1 rounded"
                  onClick={() => handleDelete(team.id)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
