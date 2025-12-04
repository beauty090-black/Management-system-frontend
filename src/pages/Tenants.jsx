import React, { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { tenantApi } from "../api/tenantApi";
import "../styles/Tenants.css"

export default function TenantForm() {
  const { id } = useParams();
  const editing = !!id;
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    propertyId: null,
  });

  useEffect(() => {
    if (editing) {
      tenantApi.get(id).then(res => setForm(res.data)).catch(() => alert("Failed to load"));
    }
  }, [id]);

  const handle = (e) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
  };

  const submit = async (e) => {
    e.preventDefault();
    try {
      if (editing) await tenantApi.update(id, form);
      else await tenantApi.create(form);
      navigate("/tenants");
    } catch (err) {
      console.error(err);
      alert("Save failed");
    }
  };

  return (
    <form onSubmit={submit} className="tenant-form">
      <h2>{editing ? "Edit" : "Add"} Tenant</h2>
      <div>
        <label>Name</label>
        <input name="name" value={form.name} onChange={handle} required />
      </div>
      <div>
        <label>Email</label>
        <input name="email" value={form.email} onChange={handle} type="email" required />
      </div>
      <div>
        <label>Phone</label>
        <input name="phone" value={form.phone} onChange={handle} required />
      </div>
      <div>
        <label>Property ID</label>
        <input name="propertyId" value={form.propertyId || ""} onChange={handle} type="number" />
      </div>
      <button type="submit">Save</button>
      <button type="button" onClick={() => navigate(-1)}>Cancel</button>
    </form>
  );
}
