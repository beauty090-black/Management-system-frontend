import React from "react";
import { Routes, Route, Link } from "react-router-dom";
import PropertiesPage from "./pages/PropertiesPage";
import PropertyForm from "./pages/PropertyForm";
import TenantsPage from "./pages/Tenants";
import "./styles/App.css";

export default function App() {
  return (
    <div className="app">
      <nav className="navbar">
        <div className="nav-links">
          <Link to="/" className="font-bold">Property Manager</Link>
          <Link to="/properties">Properties</Link>
          <Link to="/tenants">Tenants</Link>
        </div>
      </nav>

      <main className="main-content">
        <Routes>
          <Route path="/" element={
            <div className="full-height dashboard">
              <h1>Welcome to Property Manager</h1>
              <p>Manage all your properties and tenants efficiently</p>
            </div>
          }/>
          <Route path="/properties" element={<PropertiesPage />} />
          <Route path="/properties/new" element={<PropertyForm />} />
          <Route path="/properties/:id/edit" element={<PropertyForm />} />
          <Route path="/tenants" element={<TenantsPage />} />
        </Routes>
      </main>
    </div>
  );
}
