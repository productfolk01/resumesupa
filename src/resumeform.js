import React, { useState } from "react";
import { supabase } from "./supabaseClient";
import { useNavigate } from "react-router-dom";

const ResumeForm = () => {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    skills: "",
    resume: null,
    photo: null,
  });
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  // 🔹 Handle input & file changes
  const handleChange = (e) => {
    const { name, value, files } = e.target;
    if (files) setFormData({ ...formData, [name]: files[0] });
    else setFormData({ ...formData, [name]: value });
  };

  // 🔹 Form submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      if (!formData.resume || !formData.photo) {
        alert("Please upload both resume and photo before submitting.");
        setLoading(false);
        return;
      }

      // Create unique IDs for filenames
      const uniqueId = crypto.randomUUID();

      // 1️⃣ Upload Resume
      const resumeFileName = `${uniqueId}_${formData.resume.name}`;
      const { error: resumeError } = await supabase.storage
        .from("resumes")
        .upload(resumeFileName, formData.resume);

      if (resumeError) throw resumeError;

      const resumeUrl = supabase.storage
        .from("resumes")
        .getPublicUrl(resumeFileName).data.publicUrl;

      // 2️⃣ Upload Photo
      const photoFileName = `${uniqueId}_${formData.photo.name}`;
      const { error: photoError } = await supabase.storage
        .from("profile_photos")
        .upload(photoFileName, formData.photo);

      if (photoError) throw photoError;

      const photoUrl = supabase.storage
        .from("profile_photos")
        .getPublicUrl(photoFileName).data.publicUrl;

      // 3️⃣ Insert Data into `resumes` Table
      const { data, error: insertError } = await supabase
        .from("resumes")
        .insert([
          {
            full_name: formData.fullName,
            email: formData.email,
            skills: formData.skills,
            resume_url: resumeUrl,
            photo_url: photoUrl,
          },
        ]);

      if (insertError) throw insertError;

      alert("✅ Resume submitted successfully!");
      console.log("✅ Data inserted:", data);

      // 🔄 Reset form fields
      setFormData({
        fullName: "",
        email: "",
        skills: "",
        resume: null,
        photo: null,
      });

      // ⏩ Automatically navigate to the View page
      navigate("/view");
    } catch (error) {
      console.error("❌ Error submitting form:", error.message);
      alert("❌ Error submitting form: " + error.message);
    }

    setLoading(false);
  };

  // If uploading, show message
  if (loading) {
    return (
      <p style={{ textAlign: "center", marginTop: "100px", color: "#555" }}>
        Uploading your resume... please wait ⏳
      </p>
    );
  }

  return (
    <div
      style={{
        width: "400px",
        margin: "50px auto",
        display: "flex",
        flexDirection: "column",
        gap: "10px",
      }}
    >
      <h2 style={{ textAlign: "center" }}>📄 Resume Submission Form</h2>

      <form onSubmit={handleSubmit}>
        <label>Full Name</label>
        <input
          type="text"
          name="fullName"
          value={formData.fullName}
          onChange={handleChange}
          placeholder="Enter your full name"
          required
        />

        <label>Email Address</label>
        <input
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          placeholder="Enter your email"
          required
        />

        <label>Skills</label>
        <textarea
          name="skills"
          value={formData.skills}
          onChange={handleChange}
          placeholder="List your skills"
          rows="3"
        ></textarea>

        <label>Upload Resume (PDF/DOC)</label>
        <input
          type="file"
          name="resume"
          accept=".pdf,.doc,.docx"
          onChange={handleChange}
          required
        />

        <label>Upload Profile Photo</label>
        <input
          type="file"
          name="photo"
          accept="image/*"
          onChange={handleChange}
          required
        />

        <button
          type="submit"
          disabled={loading}
          style={{
            backgroundColor: "#4CAF50",
            color: "white",
            border: "none",
            padding: "10px",
            borderRadius: "5px",
            cursor: "pointer",
            marginTop: "10px",
          }}
        >
          {loading ? "Uploading..." : "Submit Resume 🚀"}
        </button>
      </form>

      <button
        onClick={() => navigate("/view")}
        style={{
          backgroundColor: "#2196F3",
          color: "white",
          border: "none",
          padding: "10px",
          borderRadius: "5px",
          cursor: "pointer",
          marginTop: "15px",
        }}
      >
        View Submitted Resumes 📁
      </button>
    </div>
  );
};

export default ResumeForm;
