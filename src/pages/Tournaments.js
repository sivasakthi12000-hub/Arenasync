import React, { useState } from "react";
import { useLocation } from "react-router-dom";
import tournamentsData from "../data/tournaments.json";
import sportsData from "../data/sports.json";
import TournamentCard from "../components/TournamentCard";
import "../styles/tournament.css";

const Tournaments = () => {
  const { search } = useLocation();
  const params = new URLSearchParams(search);
  const sportFilter = params.get("sport");
  const [timeFilter, setTimeFilter] = useState("all"); // all, future, post

  // Get background image for selected sport
  const getSportBackground = (sportId) => {
    const backgrounds = {
      1: "https://media.istockphoto.com/id/1176781177/photo/empty-green-soccer-football-pitch-aerial-view.jpg?s=2048x2048&w=is&k=20&c=oKNkgOkoa6f2FUrhJNKPbH1BjaQnf2k8XcPZVsM4VxY=", // Soccer field
      2: "https://media.istockphoto.com/id/1222651261/photo/top-view-of-a-basketball-court-during-a-game-players-are-on-the-field-spectators-around-the.jpg?s=2048x2048&w=is&k=20&c=7ChPrHWsXa4PZvArKakprdluLSdL24UJB6bHqiruc3g=", // Basketball court
      3: "https://media.istockphoto.com/id/1126312927/photo/tennis-clay-court-view-from-the-birds-flight-aerial-photography.jpg?s=2048x2048&w=is&k=20&c=KDqdGgXF6PjlbdlFYIwPDtqpGm4knB_E_J4BJnne48M=", // Tennis court
      4: "https://media.istockphoto.com/id/1082611450/photo/aerial-view-of-a-cricket-ground.jpg?s=2048x2048&w=is&k=20&c=jJWnSWMTAbyp0JDUgeWQSLxFAlHS4wEj-7Xi9XlVzJ4=", // Cricket ground
      5: "https://media.istockphoto.com/id/994269704/photo/kabaddi-at-shoolini-fair-in-thodo-ground-solan-himachal-pradesh.jpg?s=2048x2048&w=is&k=20&c=BJCssKPp2KnYHYfYHBnudh7cqfbQeBugrPLjJzhVCqc=", // Kabaddi court (using soccer field as alternative)
      6: "https://media.istockphoto.com/id/1880868639/photo/empty-professional-volleyball-court-in-lights.jpg?s=1024x1024&w=is&k=20&c=SxZ9rZi9M4uZ1vcaHaaAy8MMrE-aWmWIZZq8y9uS4Q4="  // Volleyball court
    };
    return sportId ? backgrounds[sportId] : null;
  };

  // Filter by sport
  const sportFiltered = sportFilter
    ? tournamentsData.filter((t) => t.sportId === Number(sportFilter))
    : tournamentsData;

  // Filter by time
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const filtered = sportFiltered.filter((t) => {
    const tournamentDate = new Date(t.date);
    tournamentDate.setHours(0, 0, 0, 0);

    if (timeFilter === "future") {
      return tournamentDate >= today;
    } else if (timeFilter === "post") {
      return tournamentDate < today;
    }
    return true; // "all"
  });

  const backgroundImage = getSportBackground(Number(sportFilter));

  return (
    <div
      className="tournaments-container"
      style={{
        backgroundImage: backgroundImage ? `url(${backgroundImage})` : 'none',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundAttachment: 'fixed',
        minHeight: '100vh'
      }}
    >
      {/* Overlay for better text readability */}
      {backgroundImage && (
        <div
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: 'rgba(18, 18, 18, 0.8)',
            zIndex: 1
          }}
        />
      )}

      <div style={{ position: 'relative', zIndex: 2 }}>
        <h1>Tournaments</h1>
        {sportFilter && (
          <h2>
            Sport:{" "}
            {sportsData.find((s) => s.id === Number(sportFilter))?.name ||
              "Unknown"}
          </h2>
        )}

        <div className="filter-tabs">
          <button
            className={`filter-btn ${timeFilter === "all" ? "active" : ""}`}
            onClick={() => setTimeFilter("all")}
          >
            All Tournaments
          </button>
          <button
            className={`filter-btn ${timeFilter === "future" ? "active" : ""}`}
            onClick={() => setTimeFilter("future")}
          >
            Future Tournaments
          </button>
          <button
            className={`filter-btn ${timeFilter === "post" ? "active" : ""}`}
            onClick={() => setTimeFilter("post")}
          >
            Post Tournaments
          </button>
        </div>

        <div className="card-grid">
          {filtered.map((t) => {
            const sport = sportsData.find((s) => s.id === t.sportId);
            return (
              <TournamentCard
                key={t.id}
                tournament={t}
                sportName={sport?.name || "Unknown"}
              />
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Tournaments;
