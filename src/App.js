import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";

import Home from "./pages/Home";
import Sports from "./pages/Sports";
import Tournaments from "./pages/Tournaments";
import TournamentDetails from "./pages/TournamentDetails";
import TeamList from "./pages/TeamList";
import TeamProfile from "./pages/TeamProfile";
import RegisterTeam from "./pages/RegisterTeam";
import Bracket from "./pages/Bracket";
import AddTournament from "./pages/AddTournament";

function App() {
  return (
    <Router>

      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/sports" element={<Sports />} />
        <Route path="/tournaments" element={<Tournaments />} />
        <Route path="/tournament/:id" element={<TournamentDetails />} />
        <Route path="/tournament/:id/teams" element={<TeamList />} />
        <Route path="/team/:id" element={<TeamProfile />} />
        <Route path="/register/:tournamentId" element={<RegisterTeam />} />
        <Route path="/bracket/:tournamentId" element={<Bracket />} />
        <Route path="/add-tournament" element={<AddTournament />} />
      </Routes>

    </Router>
  );
}

export default App;