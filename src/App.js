import React from "react";
import { BrowserRouter as Router, Routes, Route, NavLink } from "react-router-dom";
import ResumeForm from "./resumeform";
import ViewResumes from "./ViewResumes";

function App() {
  return (
    <Router>
      {/* 🌟 Navigation Bar */}
      <nav
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          backgroundColor: "#ffffff",
          padding: "15px",
          boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
          borderRadius: "0 0 10px 10px",
          gap: "30px",
        }}
      >
        <NavLink
          to="/"
          end
          style={({ isActive }) => ({
            textDecoration: "none",
            fontWeight: "600",
            color: isActive ? "#4CAF50" : "#333",
            borderBottom: isActive ? "3px solid #4CAF50" : "none",
            paddingBottom: "5px",
          })}
        >
          Submit Resume 📝
        </NavLink>

        <NavLink
          to="/view"
          style={({ isActive }) => ({
            textDecoration: "none",
            fontWeight: "600",
            color: isActive ? "#2196F3" : "#333",
            borderBottom: isActive ? "3px solid #2196F3" : "none",
            paddingBottom: "5px",
          })}
        >
          View Resumes 📁
        </NavLink>
      </nav>

      {/* 🌐 Routes */}
      <Routes>
        <Route path="/" element={<ResumeForm />} />
        <Route path="/view" element={<ViewResumes />} />
      </Routes>
    </Router>
  );
}

export default App;
