// src/ViewResumes.js
import React, { useEffect, useState } from "react";
import { supabase } from "./supabaseClient";

const ViewResumes = () => {
  const [resumes, setResumes] = useState([]);
  const [loading, setLoading] = useState(true);

  // ✅ Fetch all resumes from Supabase table
  useEffect(() => {
    const fetchResumes = async () => {
      const { data, error } = await supabase
        .from("resumes")
        .select("*")
        .order("id", { ascending: false }); // newest first

      if (error) {
        console.error("❌ Error fetching resumes:", error.message);
      } else {
        setResumes(data || []);
      }
      setLoading(false);
    };

    fetchResumes();
  }, []);

  // ✅ Handle download button click
  const handleDownload = (resumeUrl) => {
    if (resumeUrl) {
      window.open(resumeUrl, "_blank"); // open resume in new tab
    } else {
      alert("Resume not available for this record.");
    }
  };

  if (loading) {
    return <p style={{ textAlign: "center", marginTop: "50px" }}>Loading data...</p>;
  }

  return (
    <div style={{ width: "90%", margin: "50px auto" }}>
      <h2 style={{ textAlign: "center" }}>📄 All Submitted Resumes</h2>

      {resumes.length === 0 ? (
        <p style={{ textAlign: "center" }}>No resumes found in the database.</p>
      ) : (
        <table
          style={{
            width: "100%",
            borderCollapse: "collapse",
            marginTop: "30px",
          }}
        >
          <thead>
            <tr style={{ backgroundColor: "#f0f0f0" }}>
              <th style={thStyle}>ID</th>
              <th style={thStyle}>Full Name</th>
              <th style={thStyle}>Email</th>
              <th style={thStyle}>Skills</th>
              <th style={thStyle}>Photo</th>
              <th style={thStyle}>Resume</th>
            </tr>
          </thead>
          <tbody>
            {resumes.map((resume) => (
              <tr key={resume.id}>
                <td style={tdStyle}>{resume.id}</td>
                <td style={tdStyle}>{resume.full_name}</td>
                <td style={tdStyle}>{resume.email}</td>
                <td style={tdStyle}>{resume.skills}</td>
                <td style={tdStyle}>
                  {resume.photo_url ? (
                    <img
                      src={resume.photo_url}
                      alt="Profile"
                      width="50"
                      height="50"
                      style={{ borderRadius: "50%" }}
                    />
                  ) : (
                    "No Photo"
                  )}
                </td>
                <td style={tdStyle}>
                  {resume.resume_url ? (
                    <button
                      onClick={() => handleDownload(resume.resume_url)}
                      style={{
                        backgroundColor: "#4CAF50",
                        color: "white",
                        border: "none",
                        padding: "6px 12px",
                        borderRadius: "5px",
                        cursor: "pointer",
                      }}
                    >
                      Download 📥
                    </button>
                  ) : (
                    "No File"
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

// 🎨 Styles for table headers and data cells
const thStyle = {
  border: "1px solid #ddd",
  padding: "10px",
  textAlign: "left",
  backgroundColor: "#f7f7f7",
};

const tdStyle = {
  border: "1px solid #ddd",
  padding: "10px",
  verticalAlign: "middle",
};

export default ViewResumes;
