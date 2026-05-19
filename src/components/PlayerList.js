import React from "react";
import PlayerCard from "./PlayerCard";

function PlayerList({ players, selectedPlayer, onSelectPlayer }) {
  return (
    <div className="player-list">
      <h2 className="list-title">🌟 Cricket Stars</h2>
      <p className="list-subtitle">{players.length} players · Click to view profile</p>
      <div className="cards-container">
        {players.map((player) => (
          <PlayerCard
            key={player.id}
            player={player}
            isSelected={selectedPlayer?.id === player.id}
            onClick={onSelectPlayer}
          />
        ))}
      </div>
    </div>
  );
}

export default PlayerList;
