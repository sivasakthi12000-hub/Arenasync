import React from "react";
import sportsData from "../data/sports.json";
import SportCard from "../components/SportCard";
import "../styles/sports.css";

const Sports = () => (
  <div className="sports-container">
    <h1>Sports</h1>
    <div className="card-grid">
      {sportsData.map((s) => (
        <SportCard key={s.id} sport={s} />
      ))}
    </div>
  </div>
);

export default Sports;
