import React from "react";

const roleColors = {
  Batsman: { bg: "#e8f5e9", border: "#4caf50", text: "#2e7d32" },
  "Fast Bowler": { bg: "#fce4ec", border: "#e91e63", text: "#880e4f" },
  "All-Rounder": { bg: "#fff3e0", border: "#ff9800", text: "#e65100" },
  "Leg Spinner": { bg: "#e8eaf6", border: "#5c6bc0", text: "#283593" },
};

function PlayerCard({ player, isSelected, onClick }) {
  const colors = roleColors[player.role] || {
    bg: "#f5f5f5",
    border: "#9e9e9e",
    text: "#424242",
  };

  return (
    <div
      className={`player-card ${isSelected ? "selected" : ""}`}
      onClick={() => onClick(player)}
      style={{
        borderLeft: `5px solid ${colors.border}`,
      }}
    >
      <div className="player-emoji">{player.image}</div>
      <div className="player-summary">
        <h3 className="player-name">{player.name}</h3>
        <p className="player-country">🌍 {player.country}</p>
        <span
          className="player-role-badge"
          style={{
            background: colors.bg,
            color: colors.text,
            border: `1px solid ${colors.border}`,
          }}
        >
          {player.role}
        </span>
        {player.role === "Batsman" || player.role === "All-Rounder" ? (
          <p className="player-quick-stat">
            🏏 {player.stats.runs?.toLocaleString() || player.stats.runs} Runs
          </p>
        ) : (
          <p className="player-quick-stat">
            🎯 {player.stats.wickets} Wickets
          </p>
        )}
      </div>
      <div className="arrow">{isSelected ? "▼" : "▶"}</div>
    </div>
  );
}

export default PlayerCard;
