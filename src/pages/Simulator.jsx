import { useState } from "react";

function Simulator() {
  const [params, setParams] = useState({
    budget: 250,
    cac: 500,
    growth: 15,
    price: 99,
    churn: 5
  });

  const [results, setResults] = useState({
    revenue: 125000,
    customers: 85,
    cash: 45000,
    runway: 5.2
  });

  const updateParam = (key, value) => {
    const newParams = { ...params, [key]: value };
    setParams(newParams);
    calculateResults(newParams);
  };

  const calculateResults = (p) => {
    const budget = p.budget * 1000;
    const cac = p.cac;
    const growth = p.growth / 100;
    const price = p.price;
    const churn = p.churn / 100;

    let customers = Math.floor(budget / (cac * 1.3));
    let cash = budget - (customers * cac);
    const monthlyBurn = 15000;
    let revenue = 0;
    const retention = 1 - churn;

    for (let month = 1; month <= 12; month++) {
      revenue = customers * price;
      cash = cash + revenue - monthlyBurn;
      customers = Math.floor(customers * (1 + growth) * retention);
      if (cash < 0) break;
    }

    const runway = cash > 0 ? (cash / monthlyBurn).toFixed(1) : 0;

    setResults({
      revenue: Math.round(revenue),
      customers,
      cash: Math.round(cash),
      runway
    });
  };

  const containerStyle = {
    color: '#ffffff',
    minHeight: '100vh',
    background: 'linear-gradient(135deg, #0f172a 0%, #1e293b 40%, #334155 100%)',
    padding: '24px'
  };

  const sectionStyle = {
    maxWidth: '1100px',
    margin: '0 auto',
    padding: '20px 16px'
  };

  const titleStyle = {
    fontSize: '2.5rem',
    fontWeight: '800',
    marginBottom: '24px',
    color: '#f8fafc'
  };

  const layoutStyle = {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '18px'
  };

  const panelStyle = {
    background: 'rgba(15, 23, 42, 0.85)',
    borderRadius: '14px',
    padding: '20px',
    boxShadow: '0 14px 30px rgba(0,0,0,0.35)',
    flex: '1 1 100%',
    minWidth: '280px'
  };

  const controlsStyle = {
    ...panelStyle,
    flex: '1 1 65%'
  };

  const resultsStyle = {
    ...panelStyle,
    flex: '1 1 30%',
    position: 'sticky',
    top: '20px',
    alignSelf: 'start'
  };

  const labelRowStyle = {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '10px'
  };

  const sliderBoxStyle = {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: '10px'
  };

  const sliderStyle = {
    width: '100%'
  };

  const statCard = {
    background: 'rgba(51, 65, 85, 0.7)',
    borderRadius: '10px',
    padding: '14px',
    textAlign: 'center'
  };

  const insightStyle = {
    marginTop: '18px',
    padding: '14px',
    borderRadius: '10px',
    background: 'rgba(99, 102, 241, 0.2)',
    borderLeft: '4px solid #818cf8'
  };

  return (
    <div style={containerStyle}>
      <section style={sectionStyle}>
        <h1 style={titleStyle}>🎮 What-If Simulator</h1>

        <div style={layoutStyle}>
          {/* Controls */}
          <div style={controlsStyle}>
            <div style={{ display:'flex', flexDirection:'column', gap:'24px' }}>
              {/* Budget Slider */}
              <div>
                <div style={labelRowStyle}>
                  <label style={{ fontSize:'0.9rem', fontWeight:600 }}>Initial Budget</label>
                  <span style={{ color:'#a855f7', fontWeight:700 }}>${params.budget}k</span>
                </div>
                <div style={sliderBoxStyle}>
                  <span style={{ fontSize:'0.75rem', color:'#94a3b8' }}>$50k</span>
                  <input
                    type="range"
                    min="50"
                    max="1000"
                    value={params.budget}
                    style={sliderStyle}
                    onChange={(e) => updateParam('budget', parseInt(e.target.value))}
                  />
                  <span style={{ fontSize:'0.75rem', color:'#94a3b8' }}>$1M+</span>
                </div>
              </div>

              {/* CAC Slider */}
              <div>
                <div style={labelRowStyle}>
                  <label style={{ fontSize:'0.9rem', fontWeight:600 }}>CAC (Customer Acq. Cost)</label>
                  <span style={{ color:'#60a5fa', fontWeight:700 }}>${params.cac}</span>
                </div>
                <div style={sliderBoxStyle}>
                  <span style={{ fontSize:'0.75rem', color:'#94a3b8' }}>$100</span>
                  <input
                    type="range"
                    min="100"
                    max="5000"
                    value={params.cac}
                    step="100"
                    style={sliderStyle}
                    onChange={(e) => updateParam('cac', parseInt(e.target.value))}
                  />
                  <span style={{ fontSize:'0.75rem', color:'#94a3b8' }}>$5000</span>
                </div>
              </div>

              {/* Growth Rate Slider */}
              <div>
                <div style={labelRowStyle}>
                  <label style={{ fontSize:'0.9rem', fontWeight:600 }}>Monthly Growth Rate</label>
                  <span style={{ color:'#22c55e', fontWeight:700 }}>{params.growth}%</span>
                </div>
                <div style={sliderBoxStyle}>
                  <span style={{ fontSize:'0.75rem', color:'#94a3b8' }}>5%</span>
                  <input
                    type="range"
                    min="5"
                    max="50"
                    value={params.growth}
                    step="1"
                    style={sliderStyle}
                    onChange={(e) => updateParam('growth', parseInt(e.target.value))}
                  />
                  <span style={{ fontSize:'0.75rem', color:'#94a3b8' }}>50%</span>
                </div>
              </div>

              {/* Pricing Slider */}
              <div>
                <div style={labelRowStyle}>
                  <label style={{ fontSize:'0.9rem', fontWeight:600 }}>Monthly Pricing (Per Customer)</label>
                  <span style={{ color:'#facc15', fontWeight:700 }}>${params.price}</span>
                </div>
                <div style={sliderBoxStyle}>
                  <span style={{ fontSize:'0.75rem', color:'#94a3b8' }}>$29</span>
                  <input
                    type="range"
                    min="29"
                    max="999"
                    value={params.price}
                    step="10"
                    style={sliderStyle}
                    onChange={(e) => updateParam('price', parseInt(e.target.value))}
                  />
                  <span style={{ fontSize:'0.75rem', color:'#94a3b8' }}>$999</span>
                </div>
              </div>

              {/* Churn Rate Slider */}
              <div>
                <div style={labelRowStyle}>
                  <label style={{ fontSize:'0.9rem', fontWeight:600 }}>Monthly Churn Rate</label>
                  <span style={{ color:'#f87171', fontWeight:700 }}>{params.churn}%</span>
                </div>
                <div style={sliderBoxStyle}>
                  <span style={{ fontSize:'0.75rem', color:'#94a3b8' }}>1%</span>
                  <input
                    type="range"
                    min="1"
                    max="20"
                    value={params.churn}
                    step="1"
                    style={sliderStyle}
                    onChange={(e) => updateParam('churn', parseInt(e.target.value))}
                  />
                  <span style={{ fontSize:'0.75rem', color:'#94a3b8' }}>20%</span>
                </div>
              </div>
            </div>
          </div>

          {/* Results Card */}
          <div style={{ flex:'1 1 30%' }}>
            <div style={{ ...resultsStyle }}>
              <h3 style={{ fontWeight:700, marginBottom:'18px', textAlign:'center' }}>12-Month Projection</h3>
              <div style={{ display:'grid', gap:'12px' }}>
                <div className="text-center p-4 bg-purple-400/10 rounded-lg">
                  <p className="text-xs text-gray-400 mb-1">Projected Revenue</p>
                  <p className="text-2xl font-bold text-purple-400">${results.revenue.toLocaleString()}</p>
                </div>
                <div className="text-center p-4 bg-blue-400/10 rounded-lg">
                  <p className="text-xs text-gray-400 mb-1">Customers at Month 12</p>
                  <p className="text-2xl font-bold text-blue-400">{results.customers}</p>
                </div>
                <div className="text-center p-4 bg-green-400/10 rounded-lg">
                  <p className="text-xs text-gray-400 mb-1">Cash Remaining</p>
                  <p className="text-2xl font-bold text-green-400">${results.cash.toLocaleString()}</p>
                </div>
                <div className="text-center p-4 bg-red-400/10 rounded-lg">
                  <p className="text-xs text-gray-400 mb-1">Runway</p>
                  <p className="text-2xl font-bold text-red-400">{results.runway} months</p>
                </div>
              </div>
              <div className="mt-6 p-4 bg-purple-400/10 rounded-lg border-l-3 border-purple-400">
                <p className="text-xs text-gray-400 mb-2">💡 Insight</p>
                <p className="text-xs text-gray-300">
                  {results.runway > 6 ? '✅ Great trajectory! Your startup can reach profitability.' :
                   results.runway > 3 ? '⚠️ Moderate runway. Consider increasing revenue.' :
                   '❌ Low runway. Focus on customer acquisition.'}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Simulator;