import React from "react";
import Navbar from "../Components/Navbar";
import Footer from "../Components/Footer";
import ParticlesBackground from "../Components/ParticlesBackground";
import UsuariosDashboard from "../Components/Usuariosdashboard";
import "../Styles/Dashboard.css";

// Keep the management tools separate from the public project showcase.
export default function Dashboard() {
  return (
    <div className="dashboard-container">
      <ParticlesBackground />
      <Navbar active="Projects" />
      <main className="dashboard-page">
        <h1>User Management Dashboard</h1>
        <UsuariosDashboard />
      </main>
      <Footer />
    </div>
  );
}
