import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { propertyApi } from "../api/propertyApi";
import "../styles/PropertyForm.css";

export default function PropertyForm() {
  const { id } = useParams();
  const editing = !!id;
  const navigate = useNavigate();

  const [form, setForm] = useState({
    title: "",
    address: "",
    notes: "",
    units: 1,
    owner: ""
  });

  useEffect(() => {
    if (editing) {
      propertyApi.get(id)
        .then(res => setForm(res.data))
        .catch(() => alert("Failed to load"));
    }
  }, [id]);

  const handle = (e) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: name === "units" ? Number(value) : value }));
  };

  const submit = (e) => {
    e.preventDefault();
    const action = editing ? propertyApi.update(id, form) : propertyApi.create(form);
    action.then(() => navigate("/properties"))
      .catch(() => alert("Save failed"));
  };

  return (
    <form onSubmit={submit} className="property-form">
      <h2>{editing ? "Edit" : "Add"} Property</h2>
      <div className="mb-3">
        <label>Title</label>
        <input name="title" value={form.title} onChange={handle} required/>
      </div>
      <div className="mb-3">
        <label>Address</label>
        <textarea name="address" value={form.address} onChange={handle} required/>
      </div>
      <div className="mb-3">
        <label>Units</label>
        <input type="number" name="units" value={form.units} min="1" onChange={handle}/>
      </div>
      <div className="mb-3">
        <label>Notes</label>
        <textarea name="notes" value={form.notes} onChange={handle}/>
      </div>
      <div className="flex">
        <button type="submit" className="btn">Save</button>
        <button type="button" onClick={() => navigate(-1)} className="btn-secondary">Cancel</button>
      </div>
    </form>
  );
}
