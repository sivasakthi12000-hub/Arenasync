import React from "react";
import { Link } from "react-router-dom";
import sportsData from "../data/sports.json";
import SportCard from "../components/SportCard";
import "../styles/home.css";

const Home = () => (
  <div className="home-container">
    <div className="hero">
      <h1>Welcome to ArenaSync</h1>
      <p>Your hub for discovering and joining multi-sport tournaments.</p>
      <Link to="/sports" className="btn-primary">
        Browse Sports
      </Link>
    </div>

    <section>
      <h2>All Sports</h2>
      <div className="card-grid">
        {sportsData.map((s) => (
          <SportCard key={s.id} sport={s} />
        ))}
      </div>
    </section>
  </div>
);

export default Home;
