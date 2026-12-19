import React, { useEffect, useState } from "react";
import toast from "react-hot-toast";
import api from "../../api/axios.js";

export default function Departments() {
  const [departments, setDepartments] = useState([]);
  const [form, setForm] = useState({ name: "", code: "", description: "", categories: "" });

  const load = () => api.get("/departments").then(({ data }) => setDepartments(data.departments));
  useEffect(() => { load(); }, []);

  const create = async (e) => {
    e.preventDefault();
    try {
      await api.post("/departments", { ...form, categories: form.categories.split(",").map((s) => s.trim()).filter(Boolean) });
      toast.success("Department created");
      setForm({ name: "", code: "", description: "", categories: "" });
      load();
    } catch (err) { toast.error(err.response?.data?.message || "Failed to create department"); }
  };

  return (
    <div className="max-w-4xl mx-auto px-6 py-8">
      <h1 className="text-2xl font-bold mb-6">Manage Departments</h1>

      <div className="card mb-6">
        <div className="font-semibold mb-3">Add New Department</div>
        <form onSubmit={create} className="grid sm:grid-cols-2 gap-3">
          <input className="input" placeholder="Name" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
          <input className="input" placeholder="Code (e.g. PARKS)" required value={form.code} onChange={(e) => setForm({ ...form, code: e.target.value })} />
          <input className="input sm:col-span-2" placeholder="Description" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
          <input className="input sm:col-span-2" placeholder="Categories (comma-separated)" value={form.categories} onChange={(e) => setForm({ ...form, categories: e.target.value })} />
          <button className="btn-primary sm:col-span-2">Add Department</button>
        </form>
      </div>

      <div className="grid sm:grid-cols-2 gap-4">
        {departments.map((d) => (
          <div key={d._id} className="card">
            <div className="flex justify-between">
              <div className="font-semibold">{d.name}</div>
              <span className="text-xs bg-gray-100 px-2 py-0.5 rounded-full">{d.code}</span>
            </div>
            <p className="text-sm text-gray-500 mt-1">{d.description}</p>
            <div className="text-xs text-gray-400 mt-2">Categories: {d.categories?.join(", ") || "—"}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
