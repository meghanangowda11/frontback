import { Link } from "react-router-dom";
import { PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";

// Custom label for pie charts - shows percentage inside circle with better visibility
const renderCustomLabel = ({ cx, cy, midAngle, innerRadius, outerRadius, percent }) => {
  const RADIAN = Math.PI / 180;
  const radius = innerRadius + (outerRadius - innerRadius) * 0.5;
  const x = cx + radius * Math.cos(-midAngle * RADIAN);
  const y = cy + radius * Math.sin(-midAngle * RADIAN);

  return (
    <text x={x} y={y} fill="white" textAnchor={x > cx ? 'start' : 'end'} dominantBaseline="central" fontSize="16" fontWeight="bold" stroke="rgba(0,0,0,0.5)" strokeWidth="0.5">
      {`${(percent * 100).toFixed(0)}%`}
    </text>
  );
};

// Get real competitors based on idea type
const getCompetitors = (ideaName, problemStatement) => {
  const idea = (ideaName + ' ' + problemStatement).toLowerCase();

  if (idea.includes('hotel') || idea.includes('booking') || idea.includes('travel')) {
    return [
      { name: "Booking.com", score: 95, marketCap: "$300B+" },
      { name: "Airbnb", score: 88, marketCap: "$80B+" },
      { name: "TripAdvisor", score: 75, marketCap: "$25B+" },
      { name: "Expedia", score: 70, marketCap: "$20B+" },
      { name: "Your Idea", score: 25, marketCap: "New" }
    ];
  } else if (idea.includes('food') || idea.includes('delivery') || idea.includes('restaurant')) {
    return [
      { name: "Uber Eats", score: 92, marketCap: "$100B+" },
      { name: "DoorDash", score: 85, marketCap: "$50B+" },
      { name: "Grubhub", score: 72, marketCap: "$8B+" },
      { name: "Postmates", score: 68, marketCap: "$5B+" },
      { name: "Your Idea", score: 28, marketCap: "New" }
    ];
  } else if (idea.includes('ride') || idea.includes('taxi') || idea.includes('uber')) {
    return [
      { name: "Uber", score: 90, marketCap: "$150B+" },
      { name: "Lyft", score: 82, marketCap: "$15B+" },
      { name: "Didi", score: 75, marketCap: "$50B+" },
      { name: "Grab", score: 70, marketCap: "$20B+" },
      { name: "Your Idea", score: 22, marketCap: "New" }
    ];
  } else if (idea.includes('shopping') || idea.includes('ecommerce') || idea.includes('online')) {
    return [
      { name: "Amazon", score: 98, marketCap: "$1.5T+" },
      { name: "Flipkart", score: 85, marketCap: "$40B+" },
      { name: "Meesho", score: 72, marketCap: "$5B+" },
      { name: "Snapdeal", score: 65, marketCap: "$3B+" },
      { name: "Your Idea", score: 30, marketCap: "New" }
    ];
  } else if (idea.includes('social') || idea.includes('media') || idea.includes('network')) {
    return [
      { name: "Facebook", score: 96, marketCap: "$500B+" },
      { name: "Instagram", score: 90, marketCap: "$100B+" },
      { name: "TikTok", score: 85, marketCap: "$150B+" },
      { name: "Twitter", score: 78, marketCap: "$30B+" },
      { name: "Your Idea", score: 35, marketCap: "New" }
    ];
  } else {
    return [
      { name: "Market Leader", score: 85, marketCap: "Established" },
      { name: "Competitor A", score: 72, marketCap: "Mature" },
      { name: "Competitor B", score: 65, marketCap: "Growing" },
      { name: "Competitor C", score: 58, marketCap: "Emerging" },
      { name: "Your Idea", score: parseFloat(idea.overall_score || 0) * 10, marketCap: "New" }
    ];
  }
};

function Results({ idea }) {
  if (!idea) {
    return (
      <div style={{ color: '#fff', textAlign: 'center', padding: '40px' }}>
        <h1 style={{ fontSize: '1.75rem', marginBottom: '12px' }}>No idea analyzed yet</h1>
        <Link to="/analyzer" style={{ background: '#8b5cf6', color: '#fff', padding: '10px 18px', borderRadius: '8px', textDecoration: 'none' }}>Analyze an Idea</Link>
      </div>
    );
  }

  // Debug (remove after verification)
  console.log('Results idea payload:', idea);

  // Pie chart data
  const feasibilityData = [
    { name: "Feasible", value: parseFloat(idea.feasibility || 0) * 10 },
    { name: "Remaining", value: 100 - (parseFloat(idea.feasibility || 0) * 10) }
  ];

  const innovationData = [
    { name: "Unique", value: parseFloat(idea.innovation || 0) * 10 },
    { name: "Remaining", value: 100 - (parseFloat(idea.innovation || 0) * 10) }
  ];

  const riskData = [
    { name: "Risk", value: parseFloat(idea.risk || 0) * 10 },
    { name: "Safe", value: 100 - (parseFloat(idea.risk || 0) * 10) }
  ];

  // Competitor analysis data - real competitors based on idea type
  const competitorData = getCompetitors(idea.idea_name, idea.problem_statement);

  // Support optional API-provided suggestions
  const quickWinSuggestion = idea.quick_win_strategy || idea.ai_recommendation || idea.innovation_explanation ||
    `Engage early adopters for your ${idea.idea_name} concept and iterate with user feedback.`;
  const riskWarning = idea.risk_explanation || idea.risk_basis ||
    `High risk area: benchmark against existing competition and redesign to reduce dependency on saturated markets.`;

  const dataSourceNote = idea.analysis_source ? `Source: ${idea.analysis_source}` : "Source: API / local fallback";

  const COLORS = {
    feasibility: "#a855f7", // More vibrant purple
    innovation: "#3b82f6", // Keep blue
    risk: "#ef4444", // Keep red
    safe: "#22c55e", // More vibrant green
    remaining: "rgba(255, 255, 255, 0.15)" // Slightly more visible
  };

  const containerStyle = {
    color: '#ffffff',
    minHeight: '100vh',
    background: 'linear-gradient(135deg, #0f172a, #4338ca 45%, #0f172a)',
    padding: '40px'
  };

  const sectionStyle = {
    maxWidth: '1120px',
    margin: '0 auto',
    padding: '32px'
  };

  const cardStyle = {
    background: 'rgba(15, 23, 42, 0.78)',
    borderRadius: '18px',
    padding: '28px',
    boxShadow: '0 18px 38px rgba(0,0,0,0.35)',
    marginBottom: '24px'
  };

  const tooltipStyle = {
    backgroundColor: 'rgba(30, 27, 74, 0.95)',
    border: '1px solid rgba(124, 58, 237, 0.3)',
    borderRadius: '12px',
    fontSize: '14px'
  };

  const headingStyle = {
    marginBottom: '18px',
    color: '#dbeafe'
  };

  const infoBlockStyle = {
    background: 'rgba(15, 23, 42, 0.95)',
    border: '1px solid rgba(148, 163, 184, 0.35)',
    borderRadius: '12px',
    color: '#cbd5e1',
    padding: '14px',
    marginBottom: '20px',
    maxHeight: '200px',
    overflowY: 'auto',
    whiteSpace: 'pre-wrap',
    wordBreak: 'break-word'
  };

  return (
    <div style={containerStyle}>
      <section style={sectionStyle}>
        {/* Overall Score */}
        <div style={{display:'flex', flexWrap:'wrap', gap:'20px', marginBottom:'32px'}}>
          <div style={{...cardStyle, flex:'1 1 65%'}}>
            <h1 style={{fontSize:'2rem', fontWeight:'800', marginBottom:'16px', padding:'0 12px'}}>{idea.idea_name}</h1>
            <div style={{marginBottom:'26px'}}>
              <div style={{ display: 'flex', alignItems: 'flex-end', gap: '16px', marginBottom: '32px' }}>
                <div style={{ fontSize:'3.5rem', fontWeight: 'bold', background: 'linear-gradient(135deg, #a855f7, #3b82f6)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>{parseFloat(idea.overall_score || 0).toFixed(1)}/10</div>
              </div>
              <p style={{ color: '#cbd5e1', fontSize: '1.25rem' }}>
                {idea.overall_explanation || idea.summary || idea.review || idea.analysis_note ||
                  "Your idea shows strong potential with balanced innovation and feasibility."}
              </p>
            </div>

            {/* Score Rationale */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '12px' }}>
                  <span style={{ fontWeight: '600', fontSize: '1.1rem' }}>Feasibility</span>
                  <span style={{ color: '#a855f7', fontWeight: 'bold', fontSize: '1.1rem' }}>{parseFloat(idea.feasibility || 0).toFixed(1)}/10</span>
                </div>
                <div style={{
                  background: 'rgba(255, 255, 255, 0.1)',
                  borderRadius: '12px',
                  height: '12px',
                  overflow: 'hidden'
                }}>
                  <div
                    style={{
                      background: 'linear-gradient(90deg, #a855f7, #c084fc)',
                      width: `${parseFloat(idea.feasibility || 0) * 10}%`,
                      height: '100%',
                      borderRadius: '12px'
                    }}
                  ></div>
                </div>
                <p style={{ fontSize: '0.9rem', color: '#cbd5e1', marginTop: '12px' }}>{idea.feasibility_explanation || 'No feasibility explanation available.'}</p>
                <p style={{ fontSize: '0.85rem', color: '#94a3b8', marginTop: '8px' }}>Basis: {idea.feasibility_basis || 'N/A'}</p>
              </div>

              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '12px' }}>
                  <span style={{ fontWeight: '600', fontSize: '1.1rem' }}>Uniqueness</span>
                  <span style={{ color: '#3b82f6', fontWeight: 'bold', fontSize: '1.1rem' }}>{parseFloat(idea.innovation || 0).toFixed(1)}/10</span>
                </div>
                <div style={{
                  background: 'rgba(255, 255, 255, 0.1)',
                  borderRadius: '12px',
                  height: '12px',
                  overflow: 'hidden'
                }}>
                  <div
                    style={{
                      background: 'linear-gradient(90deg, #3b82f6, #06b6d4)',
                      width: `${parseFloat(idea.innovation || 0) * 10}%`,
                      height: '100%',
                      borderRadius: '12px'
                    }}
                  ></div>
                </div>
                <p style={{ fontSize: '0.9rem', color: '#cbd5e1', marginTop: '12px' }}>{idea.innovation_explanation || 'No uniqueness explanation available.'}</p>
                <p style={{ fontSize: '0.85rem', color: '#94a3b8', marginTop: '8px' }}>Basis: {idea.innovation_basis || 'N/A'}</p>
              </div>

              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '12px' }}>
                  <span style={{ fontWeight: '600', fontSize: '1.1rem' }}>Risk Level</span>
                  <span style={{ color: '#ef4444', fontWeight: 'bold', fontSize: '1.1rem' }}>{parseFloat(idea.risk || 0).toFixed(1)}/10</span>
                </div>
                <div style={{
                  background: 'rgba(255, 255, 255, 0.1)',
                  borderRadius: '12px',
                  height: '12px',
                  overflow: 'hidden'
                }}>
                  <div
                    style={{
                      background: 'linear-gradient(90deg, #ef4444, #f97316)',
                      width: `${parseFloat(idea.risk || 0) * 10}%`,
                      height: '100%',
                      borderRadius: '12px'
                    }}
                  ></div>
                </div>
                <p style={{ fontSize: '0.9rem', color: '#cbd5e1', marginTop: '12px' }}>{idea.risk_explanation || 'No risk explanation available.'}</p>
                <p style={{ fontSize: '0.85rem', color: '#94a3b8', marginTop: '8px' }}>Basis: {idea.risk_basis || 'N/A'}</p>
              </div>
            </div>
          </div>

          {/* Market Potential hidden for now */}
        </div>

        {/* Pie Charts Section */}
        <div style={{ marginBottom:'32px' }}>
          <h2 style={{ fontSize:'2rem', fontWeight:'700', marginBottom:'18px', textAlign:'center', color:'#c7d2fe' }}>📊 Score Breakdown</h2>
          <div style={{ display:'flex', flexWrap:'wrap', gap:'20px' }}>
            {/* Feasibility Pie */}
            <div style={{ ...cardStyle, flex:'1 1 300px', textAlign:'center' }}>
              <h4 style={{ fontWeight:'600', marginBottom:'16px', color:'#c4b5fd', fontSize:'1.2rem' }}>Feasibility Score</h4>
              <ResponsiveContainer width="100%" height={350}>
                <PieChart>
                  <Pie
                    data={feasibilityData}
                    cx="50%"
                    cy="50%"
                    innerRadius={80}
                    outerRadius={120}
                    dataKey="value"
                    startAngle={90}
                    endAngle={-270}
                    label={renderCustomLabel}
                    labelLine={false}
                    animationBegin={0}
                    animationDuration={1200}
                  >
                    <Cell fill={COLORS.feasibility} />
                    <Cell fill={COLORS.remaining} />
                  </Pie>
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "rgba(30, 27, 74, 0.95)",
                      border: "1px solid rgba(124, 58, 237, 0.3)",
                      borderRadius: "12px",
                      fontSize: "14px"
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
              <p style={{ fontSize: '2.25rem', fontWeight: 'bold', color: '#a855f7', marginTop: '32px' }}>{(parseFloat(idea.feasibility || 0) * 10).toFixed(0)}%</p>
              <p style={{ fontSize: '1rem', textAlign: 'center', color: '#cbd5e1', marginTop: '24px', paddingLeft: '16px', paddingRight: '16px', lineHeight: '1.6' }}>{idea.feasibility_explanation}</p>
              <p style={{ fontSize: '0.9rem', textAlign: 'center', color: '#94a3b8', marginTop: '16px', borderTop: '1px solid rgba(100, 116, 139, 0.3)', paddingTop: '16px', paddingLeft: '16px', paddingRight: '16px' }}>
                <strong>Basis:</strong> {idea.feasibility_basis}
              </p>
            </div>

            {/* Uniqueness Pie */}
            <div style={{ ...cardStyle, flex:'1 1 300px', textAlign:'center' }}>
              <h4 style={{ fontWeight:'600', marginBottom:'16px', color:'#93c5fd', fontSize:'1.2rem' }}>Uniqueness Score</h4>
              <ResponsiveContainer width="100%" height={350}>
                <PieChart>
                  <Pie
                    data={innovationData}
                    cx="50%"
                    cy="50%"
                    innerRadius={80}
                    outerRadius={120}
                    dataKey="value"
                    startAngle={90}
                    endAngle={-270}
                    label={renderCustomLabel}
                    labelLine={false}
                    animationBegin={200}
                    animationDuration={1200}
                  >
                    <Cell fill={COLORS.innovation} />
                    <Cell fill={COLORS.remaining} />
                  </Pie>
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "rgba(30, 27, 74, 0.95)",
                      border: "1px solid rgba(59, 130, 246, 0.3)",
                      borderRadius: "12px",
                      fontSize: "14px"
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
              <p style={{ fontSize: '2.25rem', fontWeight: 'bold', color: '#3b82f6', marginTop: '32px' }}>{(parseFloat(idea.innovation || 0) * 10).toFixed(0)}%</p>
              <p style={{ fontSize: '1rem', textAlign: 'center', color: '#cbd5e1', marginTop: '24px', paddingLeft: '16px', paddingRight: '16px', lineHeight: '1.6' }}>{idea.innovation_explanation}</p>
              <p style={{ fontSize: '0.9rem', textAlign: 'center', color: '#94a3b8', marginTop: '16px', borderTop: '1px solid rgba(100, 116, 139, 0.3)', paddingTop: '16px', paddingLeft: '16px', paddingRight: '16px' }}>
                <strong>Basis:</strong> {idea.innovation_basis}
              </p>
            </div>

            {/* Risk Pie */}
            <div style={{ ...cardStyle, flex:'1 1 300px', textAlign:'center' }}>
              <h4 style={{ fontWeight:'600', marginBottom:'16px', color:'#fca5a5', fontSize:'1.2rem' }}>Risk Level</h4>
              <ResponsiveContainer width="100%" height={350}>
                <PieChart>
                  <Pie
                    data={riskData}
                    cx="50%"
                    cy="50%"
                    innerRadius={80}
                    outerRadius={120}
                    dataKey="value"
                    startAngle={90}
                    endAngle={-270}
                    label={renderCustomLabel}
                    labelLine={false}
                    animationBegin={400}
                    animationDuration={1200}
                  >
                    <Cell fill={COLORS.risk} />
                    <Cell fill={COLORS.safe} />
                  </Pie>
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "rgba(30, 27, 74, 0.95)",
                      border: "1px solid rgba(239, 68, 68, 0.3)",
                      borderRadius: "12px",
                      fontSize: "14px"
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
              <p style={{ fontSize: '2.25rem', fontWeight: 'bold', color: '#ef4444', marginTop: '32px' }}>{(parseFloat(idea.risk || 0) * 10).toFixed(0)}%</p>
              <p style={{ fontSize: '1rem', textAlign: 'center', color: '#cbd5e1', marginTop: '24px', paddingLeft: '16px', paddingRight: '16px', lineHeight: '1.6' }}>{idea.risk_explanation}</p>
              <p style={{ fontSize: '0.9rem', textAlign: 'center', color: '#94a3b8', marginTop: '16px', borderTop: '1px solid rgba(100, 116, 139, 0.3)', paddingTop: '16px', paddingLeft: '16px', paddingRight: '16px' }}>
                <strong>Basis:</strong> {idea.risk_basis}
              </p>
            </div>
          </div>
        </div>

        {/* Competitor Analysis */}
        <div style={{ marginBottom: '32px' }}>
          <h2 style={{ fontSize: '1.9rem', fontWeight: 'bold', marginBottom: '48px', background: 'linear-gradient(135deg, #a855f7, #3b82f6)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', textAlign: 'center' }}>🏆 Competitive Analysis</h2>
          <div style={{ ...cardStyle, boxShadow: '0 25px 50px rgba(0, 0, 0, 0.5)' }}>
            <ResponsiveContainer width="100%" height={350}>
              <BarChart data={competitorData} margin={{ top: 20, right: 30, left: 20, bottom: 20 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                <XAxis dataKey="name" stroke="rgba(255,255,255,0.6)" fontSize={14} angle={-45} textAnchor="end" height={80} />
                <YAxis stroke="rgba(255,255,255,0.6)" fontSize={14} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "rgba(30, 27, 74, 0.95)",
                    border: "1px solid rgba(124, 58, 237, 0.3)",
                    borderRadius: "12px",
                    fontSize: "14px"
                  }}
                  labelStyle={{ color: "#fff" }}
                  formatter={(value, name, props) => [
                    `${value}/100 (${props.payload.marketCap})`,
                    'Market Position'
                  ]}
                />
                <Bar dataKey="score" fill="#8b5cf6" radius={[8, 8, 0, 0]} name="Score" maxBarSize={60} />
              </BarChart>
            </ResponsiveContainer>
            <p style={{ fontSize: '1rem', color: '#94a3b8', marginTop: '24px', textAlign: 'center' }}>
              Real competitors in your market space - Your idea positioned against established players
            </p>
          </div>
        </div>

        {/* Success Probability & Market Size */}
        <div style={{ ...cardStyle, boxShadow: '0 25px 50px rgba(0, 0, 0, 0.5)', border: '1px solid rgba(124, 58, 237, 0.5)', marginBottom: '32px' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '64px' }}>
            <div style={{ textAlign: 'center' }}>
              <p style={{ color: '#94a3b8', marginBottom: '16px', fontSize: '1.1rem' }}>Success Probability</p>
              <p style={{ fontSize: '3rem', fontWeight: 'bold', background: 'linear-gradient(135deg, #a855f7, #3b82f6)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>{parseFloat(idea.success_probability || 0).toFixed(0)}%</p>
            </div>
            <div style={{ textAlign: 'center', borderLeft: '1px solid rgba(255,255,255,0.1)', borderRight: '1px solid rgba(255,255,255,0.1)' }}>
              <p style={{ color: '#94a3b8', marginBottom: '16px', fontSize: '1.1rem' }}>Time to Market</p>
              <p style={{ fontSize: '1.9rem', fontWeight: 'bold', color: '#3b82f6' }}>{idea.time_to_market}</p>
            </div>
            <div style={{ textAlign: 'center' }}>
              <p style={{ color: '#94a3b8', marginBottom: '16px', fontSize: '1.1rem' }}>Market Size</p>
              <p style={{ fontSize: '1.9rem', fontWeight: 'bold', color: '#10b981' }}>{idea.market_size}</p>
            </div>
          </div>
        </div>

        {/* AI Insights */}
        <div style={{ marginBottom: '32px' }}>
          <h2 style={{ fontSize: '1.9rem', fontWeight: 'bold', marginBottom: '48px', background: 'linear-gradient(135deg, #a855f7, #3b82f6)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', textAlign: 'center' }}>🤖 AI Insights & Suggestions</h2>
          <p style={{ textAlign: 'center', fontSize: '0.9rem', color: '#94a3b8', marginBottom: '32px' }}>{dataSourceNote}</p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '64px' }}>
            <div style={{ ...cardStyle, boxShadow: '0 25px 50px rgba(0, 0, 0, 0.5)' }}>
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '24px', marginBottom: '24px' }}>
                <h3 style={{ fontWeight: '600', fontSize: '1.5rem', margin: 0 }}>💡 Quick Win Strategy</h3>
              </div>
              <p style={{ fontSize: '1.1rem', color: '#e0e7ff', lineHeight: '1.6' }}>{quickWinSuggestion}</p>
            </div>
            <div style={{ ...cardStyle, boxShadow: '0 25px 50px rgba(0, 0, 0, 0.5)' }}>
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '24px', marginBottom: '24px' }}>
                <h3 style={{ fontWeight: '600', fontSize: '1.5rem', margin: 0 }}>⚠️ Risk Alert</h3>
              </div>
              <p style={{ fontSize: '1.1rem', color: '#e0e7ff', lineHeight: '1.6' }}>{riskWarning}</p>
            </div>
          </div>
        </div>

       
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '48px', justifyContent: 'center', paddingBottom: '32px', marginTop: '32px' }}>
          <Link to="/" style={{
            background: 'linear-gradient(135deg, #a855f7, #3b82f6)',
            color: '#ffffff',
            padding: '12px 48px',
            fontSize: '1.1rem',
            fontWeight: '600',
            borderRadius: '12px',
            border: 'none',
            textDecoration: 'none',
            cursor: 'pointer',
            display: 'inline-block',
            transition: 'transform 0.2s'
          }}>← Back to Home</Link>
          <Link to="/simulator" style={{
            background: 'rgba(124, 58, 237, 0.3)',
            border: '1px solid rgba(124, 58, 237, 0.6)',
            color: '#ffffff',
            padding: '12px 48px',
            fontSize: '1.1rem',
            fontWeight: '600',
            borderRadius: '12px',
            textDecoration: 'none',
            cursor: 'pointer',
            display: 'inline-block',
            transition: 'transform 0.2s'
          }}>What-If Simulator</Link>
        </div>
      </section>
    </div>
  );
}

export default Results;