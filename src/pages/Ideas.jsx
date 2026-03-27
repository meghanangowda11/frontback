import { Link } from "react-router-dom";

function Ideas({ ideas, onSelectIdea }) {
  return (
    <div className="text-white min-h-screen p-20 bg-gradient-to-br from-slate-900 via-purple-900/20 to-slate-900">
      <section className="max-w-7xl mx-auto px-12 py-20">
        <h1 className="text-4xl font-bold mb-20 gradient-text">💾 My Analyzed Ideas</h1>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-20">
          {ideas.length === 0 ? (
            <div className="glassmorphism p-20 text-center col-span-full text-gray-400 shadow-2xl">
              <span className="text-6xl mb-8 block">📥</span>
              <p className="text-xl mb-8">No ideas analyzed yet. Start by clicking "Analyze My Idea"!</p>
              <Link to="/analyzer" className="btn-primary mt-6 inline-block px-10 py-4">Analyze an Idea</Link>
            </div>
          ) : (
            ideas.map((idea, index) => (
              <div key={index} className="glassmorphism card-hover p-20 animate-fade-in shadow-2xl hover:shadow-purple-500/20 transition-shadow duration-300">
                <h3 className="text-2xl font-semibold mb-6">{idea.idea_name}</h3>
                <p className="text-lg text-gray-400 " >{idea.revenue_model}</p>
                <div className="flex items-end gap-4 mb-8">
                  <span className="text-5xl font-bold gradient-text">{idea.overall_score}</span>
                  <span className="text-2xl text-gray-400">/10</span>
                </div>
                <div className="space-y-4 text-base mb-8">
                  <div><span className="text-gray-400">Feasibility:</span> <span className="text-purple-400 font-semibold">{idea.feasibility}</span></div>
                  <div><span className="text-gray-400">Innovation:</span> <span className="text-blue-400 font-semibold">{idea.innovation}</span></div>
                  <div><span className="text-gray-400">Success Prob:</span> <span className="text-green-400 font-semibold">{idea.success_probability}%</span></div>
                </div>
                <button
                  onClick={() => onSelectIdea(idea)}
                  className="btn-secondary w-full py-4 text-lg hover:scale-105 transition-transform duration-200"
                >
                  View Analysis
                </button>
              </div>
            ))
          )}
        </div>
      </section>
    </div>
  );
}

export default Ideas;