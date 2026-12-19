import React, { useEffect, useState } from "react";
import toast from "react-hot-toast";
import api from "../../api/axios.js";

export default function Staff() {
  const [departments, setDepartments] = useState([]);
  const [officers, setOfficers] = useState([]);
  const [form, setForm] = useState({ name: "", email: "", password: "", role: "officer", department: "", designation: "" });

  useEffect(() => {
    api.get("/departments").then(({ data }) => setDepartments(data.departments));
    api.get("/staff/officers").then(({ data }) => setOfficers(data.officers));
  }, []);

  const create = async (e) => {
    e.preventDefault();
    try {
      await api.post("/auth/staff", form);
      toast.success(`${form.role} account created`);
      setForm({ name: "", email: "", password: "", role: "officer", department: "", designation: "" });
      api.get("/staff/officers").then(({ data }) => setOfficers(data.officers));
    } catch (err) { toast.error(err.response?.data?.message || "Failed to create account"); }
  };

  return (
    <div className="max-w-4xl mx-auto px-6 py-8">
      <h1 className="text-2xl font-bold mb-6">Manage Officer & Worker Accounts</h1>

      <div className="card mb-6">
        <div className="font-semibold mb-3">Create Staff Account</div>
        <form onSubmit={create} className="grid sm:grid-cols-2 gap-3">
          <input className="input" placeholder="Full Name" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
          <input className="input" type="email" placeholder="Email" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
          <input className="input" type="password" placeholder="Temporary Password" required minLength={6} value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} />
          <select className="input" value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })}>
            <option value="officer">Officer</option>
            <option value="worker">Worker</option>
            <option value="admin">Administrator</option>
          </select>
          <select className="input" value={form.department} onChange={(e) => setForm({ ...form, department: e.target.value })}>
            <option value="">Select department</option>
            {departments.map((d) => <option key={d._id} value={d._id}>{d.name}</option>)}
          </select>
          <input className="input" placeholder="Designation (optional)" value={form.designation} onChange={(e) => setForm({ ...form, designation: e.target.value })} />
          <button className="btn-primary sm:col-span-2">Create Account</button>
        </form>
      </div>

      <div className="font-semibold mb-3">Officers</div>
      <div className="grid sm:grid-cols-2 gap-4">
        {officers.map((o) => (
          <div key={o._id} className="card">
            <div className="font-semibold">{o.name}</div>
            <div className="text-sm text-gray-500">{o.email}</div>
            <div className="text-xs text-gray-400">{o.department?.name} · {o.designation}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
