import React, { useEffect, useState } from "react";
import { propertyApi } from "../api/propertyApi";
import { Link } from "react-router-dom";
import "../styles/PropertiesPage.css";

export default function PropertiesPage() {
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    propertyApi.list()
      .then(res => setProperties(res.data))
      .catch(() => alert("Failed to load properties"))
      .finally(() => setLoading(false));
  }, []);

  const remove = (id) => {
    if (!window.confirm("Delete property?")) return;
    propertyApi.remove(id)
      .then(() => setProperties(properties.filter(p => p.id !== id)))
      .catch(() => alert("Delete failed"));
  };

  if (loading) return <div className="loading">Loading...</div>;

  return (
    <div className="properties-page">
      <div className="header">
        <h2>Properties</h2>
        <Link to="/properties/new" className="btn">Add Property</Link>
      </div>

      <div className="property-grid">
        {properties.map(p => (
          <div key={p.id} className="property-card">
            <div className="property-info">
              <div className="title">{p.title}</div>
              <div className="address">{p.address}</div>
              <div className="units">Units: {p.units || 1}</div>
            </div>
            <div className="actions">
              <Link to={`/properties/${p.id}/edit`}>Edit</Link>
              <button onClick={() => remove(p.id)}>Delete</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
