import { useState } from "react";
import Navbar from "../components/Navbar";

export default function Funders() {
  const [message, setMessage] = useState("");
  const [loadingId, setLoadingId] = useState(null);

  const funders = [
    {
      id: 1,
      name: "Michael Moritz",
      company: "Sequoia Capital",
      tag: "Early Stage",
      funding: "$100K - $5M",
      desc: "Backed Google, PayPal & Airbnb.",
      img: "https://i.pravatar.cc/150?img=12"
    },
    {
      id: 2,
      name: "Jessica Livingston",
      company: "Y Combinator",
      tag: "Tech Startups",
      funding: "$500K",
      desc: "Co-founder of YC. Invested in Airbnb, Stripe.",
      img: "https://i.pravatar.cc/150?img=47"
    },
    {
      id: 3,
      name: "Sameer Gandhi",
      company: "Accel",
      tag: "Growth Stage",
      funding: "$1M - $10M",
      desc: "Focuses on SaaS & fintech startups.",
      img: "https://i.pravatar.cc/150?img=33"
    }
  ];

  const handleConnect = (funder) => {
    setLoadingId(funder.id);

    setTimeout(() => {
      setLoadingId(null);
      setMessage(`🚀 Request sent to ${funder.name}`);
      setTimeout(() => setMessage(""), 3000);
    }, 1200);
  };

  return (
    <div style={styles.container}>
      <Navbar />

      {/* Toast */}
      {message && <div style={styles.toast}>{message}</div>}

      <h1 style={styles.title}>🚀 Discover Investors</h1>
      <p style={styles.subtitle}>
        Connect with top VCs and angel investors instantly
      </p>

      <div style={styles.grid}>
        {funders.map((funder) => (
          <div key={funder.id} style={styles.card}>
            
            {/* Glow effect */}
            <div style={styles.glow}></div>

            <img src={funder.img} style={styles.avatar} />

            <h2>{funder.name}</h2>
            <p style={styles.company}>{funder.company}</p>

            <span style={styles.tag}>{funder.tag}</span>

            <p style={styles.desc}>{funder.desc}</p>

            <p style={styles.funding}>💰 {funder.funding}</p>

            <button
              style={styles.button}
              onClick={() => handleConnect(funder)}
              disabled={loadingId === funder.id}
            >
              {loadingId === funder.id ? "Connecting..." : "Connect Now"}
            </button>

          </div>
        ))}
      </div>
    </div>
  );
}

const styles = {
  container: {
    minHeight: "100vh",
    padding: "40px",
    background: "linear-gradient(135deg, #020617, #1e1b4b)",
    color: "#fff"
  },

  title: {
    textAlign: "center",
    fontSize: "3rem",
    fontWeight: "800"
  },

  subtitle: {
    textAlign: "center",
    color: "#cbd5e1",
    marginBottom: "40px"
  },

  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
    gap: "30px"
  },

  card: {
    position: "relative",
    padding: "30px",
    borderRadius: "20px",
    background: "rgba(255,255,255,0.05)",
    backdropFilter: "blur(20px)",
    textAlign: "center",
    overflow: "hidden",
    transition: "0.3s",
    cursor: "pointer"
  },

  glow: {
    position: "absolute",
    width: "200px",
    height: "200px",
    background: "radial-gradient(circle, rgba(168,85,247,0.4), transparent)",
    top: "-50px",
    right: "-50px"
  },

  avatar: {
    width: "90px",
    height: "90px",
    borderRadius: "50%",
    marginBottom: "15px",
    border: "3px solid #a855f7"
  },

  company: {
    color: "#a855f7",
    marginBottom: "10px"
  },

  tag: {
    background: "rgba(168,85,247,0.2)",
    padding: "5px 12px",
    borderRadius: "20px",
    fontSize: "0.8rem"
  },

  desc: {
    margin: "15px 0",
    color: "#cbd5e1",
    fontSize: "0.9rem"
  },

  funding: {
    fontWeight: "600",
    marginBottom: "15px"
  },

  button: {
    padding: "12px 20px",
    borderRadius: "10px",
    border: "none",
    background: "linear-gradient(135deg, #a855f7, #3b82f6)",
    color: "#fff",
    fontWeight: "600",
    cursor: "pointer",
    width: "100%"
  },

  toast: {
    position: "fixed",
    top: "20px",
    right: "20px",
    background: "linear-gradient(135deg, #22c55e, #16a34a)",
    padding: "15px 20px",
    borderRadius: "10px",
    fontWeight: "600",
    zIndex: 1000
  }
};