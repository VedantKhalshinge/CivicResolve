import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";
import api from "../../api/axios.js";
import { ChevronLeftIcon, PlusIcon } from "../../components/Icons.jsx";

export default function Departments() {
  const [departments, setDepartments] = useState([]);
  const [form, setForm] = useState({ name: "", code: "", description: "", categories: "" });

  const load = () => api.get("/departments").then(({ data }) => setDepartments(data.departments));
  useEffect(() => {
    load();
  }, []);

  const create = async (e) => {
    e.preventDefault();
    try {
      await api.post("/departments", {
        ...form,
        categories: form.categories
          .split(",")
          .map((s) => s.trim())
          .filter(Boolean),
      });
      toast.success("Department created");
      setForm({ name: "", code: "", description: "", categories: "" });
      load();
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to create department");
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8 sm:py-10">
      <div className="card p-5 sm:p-6 mb-6">
        <Link
          to="/admin"
          className="inline-flex items-center gap-1 text-xs font-semibold text-sage-600 hover:text-primary mb-2 transition-colors"
        >
          <ChevronLeftIcon className="w-4 h-4" />
          Back to Admin Console
        </Link>
        <h1 className="font-display text-2xl sm:text-3xl font-bold text-sage-900">
          Manage Departments
        </h1>
      </div>

      <div className="card mb-7">
        <div className="font-display font-semibold text-sage-900 mb-4">Add New Department</div>
        <form onSubmit={create} className="grid sm:grid-cols-2 gap-3.5">
          <input
            className="input"
            placeholder="Name"
            required
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
          />
          <input
            className="input"
            placeholder="Code (e.g. PARKS)"
            required
            value={form.code}
            onChange={(e) => setForm({ ...form, code: e.target.value })}
          />
          <input
            className="input sm:col-span-2"
            placeholder="Description"
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
          />
          <input
            className="input sm:col-span-2"
            placeholder="Categories (comma-separated)"
            value={form.categories}
            onChange={(e) => setForm({ ...form, categories: e.target.value })}
          />
          <button className="btn-primary sm:col-span-2">
            <PlusIcon className="w-4 h-4" />
            Add Department
          </button>
        </form>
      </div>

      <div className="grid sm:grid-cols-2 gap-4">
        {departments.map((d) => (
          <div key={d._id} className="card-hover p-5">
            <div className="flex items-start justify-between gap-2">
              <div className="font-display font-semibold text-sage-900">{d.name}</div>
              <span className="text-[11px] font-semibold bg-primary/10 text-primary px-2.5 py-1 rounded-full">
                {d.code}
              </span>
            </div>
            <p className="text-sm text-sage-600 mt-1.5 leading-relaxed">{d.description}</p>
            <div className="text-xs text-sage-500 mt-3 pt-3 border-t border-sage-200/60">
              Categories: <span className="text-sage-700">{d.categories?.join(", ") || "—"}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
