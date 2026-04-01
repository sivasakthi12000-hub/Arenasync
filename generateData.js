const fs = require('fs');

const sports = [
  { id: 1, name: "Soccer" },
  { id: 2, name: "Basketball" },
  { id: 3, name: "Tennis" },
  { id: 4, name: "Cricket" },
  { id: 5, name: "Kabaddi" },
  { id: 6, name: "Volleyball" },
  { id: 7, name: "Hockey" },
  { id: 8, name: "Badminton" },
  { id: 9, name: "Table Tennis" },
  { id: 10, name: "Swimming" }
];

const locations = [
  { city: "Chennai", state: "Tamil Nadu", district: "Chennai", ground: "M.A. Chidambaram Stadium" },
  { city: "Bangalore", state: "Karnataka", district: "Bangalore Urban", ground: "Sree Kanteerava Stadium" },
  { city: "Madurai", state: "Tamil Nadu", district: "Madurai", ground: "Jawaharlal Nehru Stadium" },
  { city: "Delhi", state: "Delhi", district: "New Delhi", ground: "Thyagaraj Sports Complex" },
  { city: "Mumbai", state: "Maharashtra", district: "Mumbai Suburban", ground: "Cricket Club of India" },
  { city: "Hyderabad", state: "Telangana", district: "Hyderabad", ground: "Rajiv Gandhi International Stadium" },
  { city: "Kolkata", state: "West Bengal", district: "Kolkata", ground: "Eden Gardens" },
  { city: "Pune", state: "Maharashtra", district: "Pune", ground: "Shaba Cricket Stadium" },
  { city: "Ahmedabad", state: "Gujarat", district: "Ahmedabad", ground: "Narendra Modi Stadium" },
  { city: "Jaipur", state: "Rajasthan", district: "Jaipur", ground: "Sawai Mansingh Stadium" }
];

const tournaments = [];
let id = 1;

sports.forEach(sport => {
  for (let i = 0; i < 15; i++) {
    let status;
    if (i < 5) status = "post";
    else if (i < 10) status = "full";
    else status = "future";

    const loc = locations[Math.floor(Math.random() * locations.length)];
    const date = new Date(2026, Math.floor(Math.random() * 12), Math.floor(Math.random() * 28) + 1).toISOString().split('T')[0];
    const lastReg = new Date(new Date(date) - Math.random() * 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0];
    const entryFee = Math.floor(Math.random() * 5000) + 1000;
    const prize = entryFee * 20;
    const registered = status === "full" ? 20 : Math.floor(Math.random() * 20);

    tournaments.push({
      id: id++,
      name: `${sport.name} Tournament ${i + 1}`,
      sportId: sport.id,
      location: loc.city,
      state: loc.state,
      district: loc.district,
      groundName: loc.ground,
      date,
      lastRegistrationDate: lastReg,
      entryFee,
      prizeAmount: prize,
      maxTeams: 20,
      registeredTeams: registered,
      status,
      description: `Exciting ${sport.name} tournament in ${loc.city}.`
    });
  }
});

fs.writeFileSync('src/data/tournaments.json', JSON.stringify(tournaments, null, 2));

// Now teams
const teams = [];
let teamId = 1;
tournaments.forEach(tournament => {
  for (let i = 0; i < 20; i++) {
    const group = i < 10 ? "A" : "B";
    const name = `Team ${teamId} (${group})`;
    const members = Math.floor(Math.random() * 5) + 8; // 8-12 members
    teams.push({
      id: teamId++,
      name,
      tournamentId: tournament.id,
      group,
      members
    });
  }
});

fs.writeFileSync('src/data/teams.json', JSON.stringify(teams, null, 2));