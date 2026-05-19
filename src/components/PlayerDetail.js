import React from "react";

function StatBox({ label, value }) {
  return (
    <div className="stat-box">
      <span className="stat-value">{value}</span>
      <span className="stat-label">{label}</span>
    </div>
  );
}

function PlayerDetail({ player }) {
  if (!player) {
    return (
      <div className="detail-placeholder">
        <div className="placeholder-icon">🏏</div>
        <h3>Select a Player</h3>
        <p>Click on any player from the list to view their detailed profile and statistics.</p>
      </div>
    );
  }

  const isBatter = player.role === "Batsman";
  const isBowler = player.role === "Fast Bowler" || player.role === "Leg Spinner";
  const isAllRounder = player.role === "All-Rounder";

  return (
    <div className="player-detail">
      {/* Header */}
      <div className="detail-header">
        <div className="detail-emoji">{player.image}</div>
        <div className="detail-title">
          <h2>{player.name}</h2>
          <p className="detail-meta">
            <span>🌍 {player.country}</span>
            <span>📅 Debut: {player.debut}</span>
          </p>
          <p className="detail-team">🏟️ {player.team}</p>
        </div>
      </div>

      {/* Bio */}
      <div className="detail-bio">
        <p>{player.bio}</p>
      </div>

      {/* Stats Grid */}
      <div className="stats-section">
        <h4>📊 Career Statistics</h4>
        <div className="stats-grid">
          <StatBox label="Matches" value={player.stats.matches} />

          {/* Batting Stats */}
          {(isBatter || isAllRounder) && (
            <>
              <StatBox label="Runs" value={player.stats.runs?.toLocaleString()} />
              <StatBox label="Avg" value={player.stats.battingAverage || player.stats.average} />
              <StatBox label="100s" value={player.stats.centuries} />
              <StatBox label="50s" value={player.stats.halfCenturies ?? "—"} />
              <StatBox label="HS" value={player.stats.highestScore ?? "—"} />
            </>
          )}

          {/* Bowling Stats */}
          {(isBowler || isAllRounder) && (
            <>
              <StatBox label="Wickets" value={player.stats.wickets} />
              <StatBox label="Avg" value={player.stats.bowlingAverage || player.stats.average} />
              <StatBox label="Best" value={player.stats.bestFigures} />
              <StatBox label="Economy" value={player.stats.economy} />
              <StatBox label="5W" value={player.stats.fiveWickets} />
            </>
          )}
        </div>
      </div>
    </div>
  );
}

export default PlayerDetail;
