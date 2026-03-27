import { Link } from "react-router-dom";
import { useState } from "react";
import Navbar from "../components/Navbar";

function Home() {
  const [searchQuery, setSearchQuery] = useState("");

  return (
    <div>
      {/* ✅ Navbar */}
      <Navbar />

      {/* Hero Section */}
      <div style={{ 
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #0f172a 0%, #4338ca 45%, #0f172a 100%)',
        padding: '60px 40px',
        color: '#ffffff',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center'
      }}>
        <section style={{ 
          textAlign: 'center', 
          maxWidth: '800px', 
          margin: '0 auto'
        }}>
          <h1 style={{
            fontSize: '3.5rem',
            fontWeight: '800',
            marginBottom: '24px',
            background: 'linear-gradient(135deg, #a855f7, #3b82f6)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent'
          }}>
            Validate Your Startup Idea with AI
          </h1>

          <p style={{
            fontSize: '1.3rem',
            color: '#cbd5e1',
            marginBottom: '32px'
          }}>
            Get feasibility, innovation, risk, and success probability instantly.
          </p>

          <Link to="/analyzer" style={{
            background: 'linear-gradient(135deg, #a855f7, #3b82f6)',
            border: 'none',
            color: '#ffffff',
            padding: '16px 40px',
            fontSize: '1.1rem',
            fontWeight: '600',
            borderRadius: '12px',
            cursor: 'pointer',
            textDecoration: 'none',
            display: 'inline-block',
            marginBottom: '32px'
          }}>
            Analyze My Idea →
          </Link>

          <div style={{
            display: 'flex',
            gap: '12px',
            maxWidth: '600px',
            margin: '0 auto'
          }}>
            <input
              type="text"
              placeholder="Search trending ideas..."
              style={{
                flex: 1,
                padding: '14px 18px',
                background: 'rgba(15, 23, 42, 0.8)',
                border: '1px solid rgba(148, 163, 184, 0.3)',
                borderRadius: '10px',
                color: '#ffffff',
                fontSize: '1rem'
              }}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />

            <button style={{
              padding: '14px 24px',
              background: 'rgba(168, 85, 247, 0.4)',
              border: '1px solid rgba(168, 85, 247, 0.6)',
              color: '#ffffff',
              borderRadius: '10px',
              cursor: 'pointer',
              fontWeight: '600'
            }}>
              Search
            </button>
          </div>
        </section>
      </div>

      {/* Trending Ideas Section */}
      <section style={{
        padding: '60px 40px',
        background: 'linear-gradient(180deg, #0f172a 0%, #1a1a3e 100%)',
        color: '#ffffff'
      }}>
        <h2 style={{
          fontSize: '2.2rem',
          fontWeight: '700',
          marginBottom: '32px',
          color: '#c7d2fe',
          textAlign: 'center'
        }}>
          ⚡ Trending Startup Ideas
        </h2>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: '24px',
          maxWidth: '1200px',
          margin: '0 auto'
        }}>
          {[
            { title: "AI-Powered Analytics", desc: "Real-time insights", score: 8.5 },
            { title: "Mental Health App", desc: "AI wellness", score: 9.2 },
            { title: "Sustainable Packaging", desc: "Eco-friendly solutions", score: 7.8 }
          ].map((idea, index) => (
            <div key={index} style={{
              background: 'rgba(20, 30, 60, 0.6)',
              border: '1px solid rgba(124, 58, 237, 0.4)',
              borderRadius: '14px',
              padding: '28px'
            }}>
              <h3 style={{
                marginBottom: '12px',
                fontSize: '1.3rem',
                fontWeight: '600',
                color: '#e0e7ff'
              }}>
                {idea.title}
              </h3>

              <p style={{
                marginBottom: '12px',
                color: 'rgba(203, 213, 225, 0.8)',
                fontSize: '0.95rem'
              }}>
                {idea.desc}
              </p>

              <p style={{
                fontSize: '14px',
                color: '#a855f7',
                fontWeight: '600'
              }}>
                Score: <strong>{idea.score}/10</strong>
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Features Section */}
      <section style={{
        padding: '60px 40px',
        background: 'linear-gradient(180deg, #1a1a3e 0%, #0f172a 100%)',
        color: '#ffffff'
      }}>
        <h2 style={{
          fontSize: '2.2rem',
          fontWeight: '700',
          marginBottom: '32px',
          color: '#c7d2fe',
          textAlign: 'center'
        }}>
          🚀 AI-Powered Features
        </h2>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: '24px',
          maxWidth: '1200px',
          margin: '0 auto'
        }}>
          {[
            { icon: "🎛️", title: "What-If Simulator", desc: "Test scenarios" },
            { icon: "💬", title: "AI Co-Founder", desc: "24/7 guidance" },
            { icon: "🔄", title: "Pivot Generator", desc: "Auto pivots" },
            { icon: "👁️", title: "Investor Lens", desc: "VC perspective" },
            { icon: "⚠️", title: "Stress Test", desc: "Challenge idea" }
          ].map((feature, index) => (
            <div key={index} style={{
              background: 'rgba(20, 30, 60, 0.6)',
              border: '1px solid rgba(124, 58, 237, 0.4)',
              borderRadius: '14px',
              padding: '28px'
            }}>
              <p style={{ fontSize: '28px', marginBottom: '12px' }}>
                {feature.icon}
              </p>

              <h3 style={{
                marginBottom: '12px',
                fontSize: '1.3rem',
                fontWeight: '600',
                color: '#e0e7ff'
              }}>
                {feature.title}
              </h3>

              <p style={{
                color: 'rgba(203, 213, 225, 0.8)',
                fontSize: '0.95rem'
              }}>
                {feature.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
}

export default Home;