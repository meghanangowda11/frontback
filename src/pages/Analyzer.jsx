import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { analyzeIdea } from "../services/api";

function Analyzer({ onSubmit }) {
  const [formData, setFormData] = useState({
    idea_name: "",
    problem_statement: "",
    target_audience: "",
    revenue_model: "",
    budget: ""
  });
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleAnalyze = async () => {
    // Validate required fields
    if (!formData.idea_name.trim() || !formData.problem_statement.trim()) {
      alert("Please fill in at least the idea name and problem statement");
      return;
    }

    try {
      setLoading(true);

      // ✅ Call backend API with full form data
      const result = await analyzeIdea(formData);

      // ✅ Send to parent (App.jsx)
      onSubmit({
        ...formData,
        ...result
      });

      // ✅ Navigate to results page
      navigate("/results");

    } catch (err) {
      console.error(err);
      alert("Error: " + (err.response?.data?.message || err.message || "Failed to analyze idea"));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #0f172a 0%, #4338ca 50%, #0f172a 100%)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        padding: "40px",
        color: "#fff"
      }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: "700px",
          background: "rgba(255,255,255,0.05)",
          padding: "30px",
          borderRadius: "16px",
          backdropFilter: "blur(10px)"
        }}
      >
        <h2 style={{ fontSize: "2rem", marginBottom: "20px" }}>
          🚀 Analyze Your Startup Idea
        </h2>

        <div style={{ marginBottom: "20px" }}>
          <label style={{ display: "block", marginBottom: "8px", fontWeight: "600" }}>
            Idea Name *
          </label>
          <input
            type="text"
            placeholder="e.g., AI-powered task management app"
            value={formData.idea_name}
            onChange={(e) => handleInputChange("idea_name", e.target.value)}
            style={{
              width: "100%",
              padding: "12px",
              borderRadius: "8px",
              border: "none",
              marginBottom: "15px",
              fontSize: "1rem",
              background: "rgba(255,255,255,0.1)",
              color: "#fff"
            }}
          />

          <label style={{ display: "block", marginBottom: "8px", fontWeight: "600" }}>
            Problem Statement *
          </label>
          <textarea
            rows="3"
            placeholder="What problem does your idea solve?"
            value={formData.problem_statement}
            onChange={(e) => handleInputChange("problem_statement", e.target.value)}
            style={{
              width: "100%",
              padding: "12px",
              borderRadius: "8px",
              border: "none",
              marginBottom: "15px",
              fontSize: "1rem",
              background: "rgba(255,255,255,0.1)",
              color: "#fff",
              resize: "vertical"
            }}
          />

          <label style={{ display: "block", marginBottom: "8px", fontWeight: "600" }}>
            Target Audience
          </label>
          <input
            type="text"
            placeholder="e.g., Small business owners, freelancers"
            value={formData.target_audience}
            onChange={(e) => handleInputChange("target_audience", e.target.value)}
            style={{
              width: "100%",
              padding: "12px",
              borderRadius: "8px",
              border: "none",
              marginBottom: "15px",
              fontSize: "1rem",
              background: "rgba(255,255,255,0.1)",
              color: "#fff"
            }}
          />

          <label style={{ display: "block", marginBottom: "8px", fontWeight: "600" }}>
            Revenue Model
          </label>
          <input
            type="text"
            placeholder="e.g., Subscription, Freemium, Commission"
            value={formData.revenue_model}
            onChange={(e) => handleInputChange("revenue_model", e.target.value)}
            style={{
              width: "100%",
              padding: "12px",
              borderRadius: "8px",
              border: "none",
              marginBottom: "15px",
              fontSize: "1rem",
              background: "rgba(255,255,255,0.1)",
              color: "#fff"
            }}
          />

          <label style={{ display: "block", marginBottom: "8px", fontWeight: "600" }}>
            Budget ($)
          </label>
          <input
            type="number"
            placeholder="e.g., 50000"
            value={formData.budget}
            onChange={(e) => handleInputChange("budget", e.target.value)}
            style={{
              width: "100%",
              padding: "12px",
              borderRadius: "8px",
              border: "none",
              marginBottom: "20px",
              fontSize: "1rem",
              background: "rgba(255,255,255,0.1)",
              color: "#fff"
            }}
          />
        </div>

        <button
          onClick={handleAnalyze}
          disabled={loading}
          style={{
            width: "100%",
            padding: "14px",
            background: loading
              ? "gray"
              : "linear-gradient(135deg, #a855f7, #3b82f6)",
            border: "none",
            borderRadius: "10px",
            color: "#fff",
            fontSize: "1.1rem",
            fontWeight: "600",
            cursor: "pointer"
          }}
        >
          {loading ? "Analyzing..." : "Analyze Idea"}
        </button>
      </div>
    </div>
  );
}

export default Analyzer;