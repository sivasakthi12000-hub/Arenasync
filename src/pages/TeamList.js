import React from "react";
import { useParams, Link } from "react-router-dom";
import teamsData from "../data/teams.json";
import tournamentsData from "../data/tournaments.json";
import TeamCard from "../components/TeamCard";
import "../styles/teams.css";

const TeamList = () => {
  const { id } = useParams();
  const teams = teamsData.filter((team) => team.tournamentId === Number(id));
  const tournament = tournamentsData.find((t) => t.id === Number(id));

  return (
    <div className="teams-container">
      <div className="teams-header">
        <h1>Registered Teams</h1>
        {tournament && <p className="tournament-ref">Tournament: <strong>{tournament.name}</strong></p>}
        <p className="team-count">Total Teams: <strong>{teams.length}</strong></p>
      </div>

      {teams.length > 0 ? (
        <div className="card-grid">
          {teams.map((team) => (
            <TeamCard key={team.id} team={team} />
          ))}
        </div>
      ) : (
        <div className="no-teams">
          <p>No teams registered yet.</p>
          <Link to={`/register/${id}`} className="btn btn-primary">
            Register a Team
          </Link>
        </div>
      )}
    </div>
  );
};

export default TeamList;
