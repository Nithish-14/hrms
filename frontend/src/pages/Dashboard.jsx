import { useEffect, useState } from "react";
import API from "../services/api";
import { Link } from "react-router-dom";

export default function Dashboard() {
  const [org, setOrg] = useState({});
  const [stats, setStats] = useState({ employees: 0, teams: 0 });

  useEffect(() => {
    const fetchData = async () => {
      try {
        const { data: orgData } = await API.get("/organisation/me");
        setOrg(orgData);

        const { data: employees } = await API.get("/employee");
        const { data: teams } = await API.get("/team");
        setStats({ employees: employees.length, teams: teams.length });
      } catch (err) {
        console.error(err);
      }
    };
    fetchData();
  }, []);

  return (
    <div className="p-10">
      <h1 className="text-3xl font-bold mb-6">Welcome, {org.name}</h1>
      <div className="flex gap-6 mb-6">
        <div className="bg-white p-6 rounded shadow w-48">
          <h2 className="text-xl font-bold">{stats.employees}</h2>
          <p>Employees</p>
        </div>
        <div className="bg-white p-6 rounded shadow w-48">
          <h2 className="text-xl font-bold">{stats.teams}</h2>
          <p>Teams</p>
        </div>
      </div>
      <nav className="flex gap-4">
        <Link
          className="bg-blue-500 text-white px-4 py-2 rounded"
          to="/employees"
        >
          Employees
        </Link>
        <Link className="bg-blue-500 text-white px-4 py-2 rounded" to="/teams">
          Teams
        </Link>
        <Link className="bg-blue-500 text-white px-4 py-2 rounded" to="/users">
          Users
        </Link>
      </nav>
    </div>
  );
}
