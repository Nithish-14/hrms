import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import API from "../services/api";

export default function UserForm() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [form, setForm] = useState({ name: "", email: "", password: "" });

  useEffect(() => {
    if (id) {
      const fetchUser = async () => {
        try {
          const { data } = await API.get(`/user/${id}`);
          setForm({ name: data.name, email: data.email, password: "" });
        } catch (err) {
          console.error(err);
        }
      };
      fetchUser();
    }
  }, [id]);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (id) {
        // Update user
        const payload = { name: form.name, email: form.email };
        if (form.password) payload.password = form.password;
        await API.put(`/user/${id}`, payload);
      } else {
        await API.post("/user", form);
      }
      navigate("/users");
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="flex flex-col items-center p-10">
      <form
        className="bg-white p-8 rounded shadow-md w-full max-w-md"
        onSubmit={handleSubmit}
      >
        <h2 className="text-2xl font-bold mb-6 text-center">
          {id ? "Edit" : "Add"} User
        </h2>
        <input
          className="w-full p-2 mb-4 border rounded"
          name="name"
          placeholder="Name"
          value={form.name}
          onChange={handleChange}
          required
        />
        <input
          className="w-full p-2 mb-4 border rounded"
          name="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
          required
        />
        <input
          className="w-full p-2 mb-4 border rounded"
          name="password"
          type="password"
          placeholder={
            id ? "New Password (leave blank to keep current)" : "Password"
          }
          value={form.password}
          onChange={handleChange}
          {...(!id && { required: true })}
        />
        <button
          className="w-full bg-blue-500 text-white p-2 rounded hover:bg-blue-600"
          type="submit"
        >
          {id ? "Update User" : "Create User"}
        </button>
      </form>
    </div>
  );
}
