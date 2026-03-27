import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { useState } from "react";
import "./App.css";

import Home from "./pages/Home";
import Analyzer from "./pages/Analyzer";
import Results from "./pages/Results";
import Simulator from "./pages/Simulator";
import Ideas from "./pages/Ideas";
import Auth from "./pages/Auth";
import Funders from "./pages/Funders";

import ProtectedRoute from "./components/ProtectedRoute"; // ✅ important
import CoFounderChat from "./components/CoFounderChat";

function App() {
  const [currentIdea, setCurrentIdea] = useState(null);
  const [ideas, setIdeas] = useState([]);
  const [showChat, setShowChat] = useState(false);

  const handleIdeaSubmit = (ideaData) => {
    setCurrentIdea(ideaData);
    setIdeas((prev) => [...prev, ideaData]);
  };

  return (
    <Router>
      <div className="app-shell">

        <Routes>
          {/* PUBLIC ROUTES */}
          <Route path="/" element={<Home />} />
          <Route path="/auth" element={<Auth />} />
          <Route path="/analyzer" element={<Analyzer onSubmit={handleIdeaSubmit} />} />
          <Route path="/results" element={<Results idea={currentIdea} />} />
          <Route path="/funders" element={<Funders />} />

          {/* 🔐 PROTECTED ROUTES */}
          <Route
            path="/simulator"
            element={
              <ProtectedRoute>
                <Simulator />
              </ProtectedRoute>
            }
          />

          <Route
            path="/ideas"
            element={
              <ProtectedRoute>
                <Ideas
                  ideas={ideas}
                  onSelectIdea={setCurrentIdea}
                />
              </ProtectedRoute>
            }
          />
        </Routes>

        {/* Floating Chat */}
        <CoFounderChat
          isOpen={showChat}
          onClose={() => setShowChat(false)}
        />

        {/* Chat Button */}
        <button
          onClick={() => setShowChat(true)}
          className="chat-float-btn"
        >
          💬
        </button>

      </div>
    </Router>
  );
}

export default App;