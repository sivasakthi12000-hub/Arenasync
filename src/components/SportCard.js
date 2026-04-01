import React from "react";
import { Link } from "react-router-dom";
import "../styles/sports.css";

const SportCard = ({ sport }) => (
  <Link to={`/tournaments?sport=${sport.id}`} className="card sport-card">
    <div className="card-content">
      <h3>{sport.name}</h3>
    </div>
  </Link>
);

export default SportCard;
