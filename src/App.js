import React, { useState } from "react";
import PlayerList from "./components/PlayerList";
import PlayerDetail from "./components/PlayerDetail";
import players from "./data/players";
import "./App.css";

function App() {
  const [selectedPlayer, setSelectedPlayer] = useState(null);
  const [filterRole, setFilterRole] = useState("All");

  const roles = ["All", "Batsman", "Fast Bowler", "Leg Spinner", "All-Rounder"];

  const filteredPlayers =
    filterRole === "All"
      ? players
      : players.filter((p) => p.role === filterRole);

  const handleSelectPlayer = (player) => {
    setSelectedPlayer((prev) => (prev?.id === player.id ? null : player));
  };

  return (
    <div className="app">
      {/* Header */}
      <header className="app-header">
        <h1>🏏 Cricket Player Hub</h1>
        <p>Explore profiles and stats of world-class cricketers</p>
      </header>

      {/* Filter Bar */}
      <div className="filter-bar">
        {roles.map((role) => (
          <button
            key={role}
            className={`filter-btn ${filterRole === role ? "active" : ""}`}
            onClick={() => {
              setFilterRole(role);
              setSelectedPlayer(null);
            }}
          >
            {role}
          </button>
        ))}
      </div>

      {/* Main Layout */}
      <main className="app-main">
        <PlayerList
          players={filteredPlayers}
          selectedPlayer={selectedPlayer}
          onSelectPlayer={handleSelectPlayer}
        />
        <div className="detail-panel">
          <PlayerDetail player={selectedPlayer} />
        </div>
      </main>

      <footer className="app-footer">
        <p>Built with ⚛️ React · Data is sample/illustrative</p>
      </footer>
    </div>
  );
}

export default App;
