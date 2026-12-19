import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";
import api from "../../api/axios.js";
import { ChevronLeftIcon, PlusIcon } from "../../components/Icons.jsx";

export default function Staff() {
  const [departments, setDepartments] = useState([]);
  const [officers, setOfficers] = useState([]);
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    role: "officer",
    department: "",
    designation: "",
  });

  useEffect(() => {
    api.get("/departments").then(({ data }) => setDepartments(data.departments));
    api.get("/staff/officers").then(({ data }) => setOfficers(data.officers));
  }, []);

  const create = async (e) => {
    e.preventDefault();
    try {
      await api.post("/auth/staff", form);
      toast.success(`${form.role} account created`);
      setForm({
        name: "",
        email: "",
        password: "",
        role: "officer",
        department: "",
        designation: "",
      });
      api.get("/staff/officers").then(({ data }) => setOfficers(data.officers));
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to create account");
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
          Manage Officer & Worker Accounts
        </h1>
      </div>

      <div className="card mb-7">
        <div className="font-display font-semibold text-sage-900 mb-4">Create Staff Account</div>
        <form onSubmit={create} className="grid sm:grid-cols-2 gap-3.5">
          <input
            className="input"
            placeholder="Full Name"
            required
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
          />
          <input
            className="input"
            type="email"
            placeholder="Email"
            required
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
          />
          <input
            className="input"
            type="password"
            placeholder="Temporary Password"
            required
            minLength={6}
            value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
          />
          <select
            className="input"
            value={form.role}
            onChange={(e) => setForm({ ...form, role: e.target.value })}
          >
            <option value="officer">Officer</option>
            <option value="worker">Worker</option>
            <option value="admin">Administrator</option>
          </select>
          <select
            className="input"
            value={form.department}
            onChange={(e) => setForm({ ...form, department: e.target.value })}
          >
            <option value="">Select department</option>
            {departments.map((d) => (
              <option key={d._id} value={d._id}>
                {d.name}
              </option>
            ))}
          </select>
          <input
            className="input"
            placeholder="Designation (optional)"
            value={form.designation}
            onChange={(e) => setForm({ ...form, designation: e.target.value })}
          />
          <button className="btn-primary sm:col-span-2">
            <PlusIcon className="w-4 h-4" />
            Create Account
          </button>
        </form>
      </div>

      <div className="inline-block card px-5 py-2.5 mb-3.5">
        <h2 className="font-display font-bold text-lg text-sage-900">Officers</h2>
      </div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {officers.map((o) => (
          <div key={o._id} className="card-hover p-5">
            <div className="w-10 h-10 rounded-full bg-primary/10 text-primary flex items-center justify-center font-display font-semibold text-sm mb-3">
              {o.name?.charAt(0)?.toUpperCase() || "O"}
            </div>
            <div className="font-display font-semibold text-sage-900">{o.name}</div>
            <div className="text-sm text-sage-600 mt-0.5 truncate">{o.email}</div>
            <div className="text-xs text-sage-500 mt-3 pt-3 border-t border-sage-200/60">
              {o.department?.name || "—"}
              {o.designation ? ` · ${o.designation}` : ""}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
