import React from "react";
import { Link } from "react-router-dom";
import "../styles/tournament.css";

const TournamentCard = ({ tournament, sportName }) => {
  // Determine status based on date and tournament status
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const tournamentDate = new Date(tournament.date);
  tournamentDate.setHours(0, 0, 0, 0);

  let statusBadge = "";
  let badgeClass = "";

  if (tournament.status === "full") {
    statusBadge = "Full";
    badgeClass = "badge-full";
  } else if (tournamentDate < today) {
    statusBadge = "Post Tournament";
    badgeClass = "badge-post";
  } else if (tournamentDate.getTime() === today.getTime()) {
    statusBadge = "Ongoing";
    badgeClass = "badge-ongoing";
  } else {
    statusBadge = "Future Tournament";
    badgeClass = "badge-future";
  }

  // Determine tournament status color for left border
  let statusColor = "";
  if (tournament.status === "ongoing") {
    statusColor = "status-green";
  } else if (tournament.status === "upcoming") {
    statusColor = "status-orange";
  } else if (tournament.status === "full") {
    statusColor = "status-red";
  }

  return (
    <div className={`card tournament-card ${statusColor}`}>
      <div className={`status-badge ${badgeClass}`}>{statusBadge}</div>
      <div className="card-content">
        <h3>{tournament.name}</h3>
        <p className="sport-name"><strong>Sport:</strong> {sportName}</p>
        <p className="location"><strong>Location:</strong> {tournament.location}</p>
        <p className="date"><strong>Date:</strong> {tournament.date}</p>
      </div>

      <div className="card-actions">
        <Link to={`/tournament/${tournament.id}`} className="btn-details">
          View Details
        </Link>
      </div>
    </div>
  );
};

export default TournamentCard;