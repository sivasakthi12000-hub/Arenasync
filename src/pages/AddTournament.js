import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/forms.css";

const AddTournament = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: "",
    sportId: "",
    location: "",
    state: "",
    district: "",
    groundName: "",
    date: "",
    lastRegistrationDate: "",
    entryFee: "",
    prizeAmount: "",
    maxTeams: "",
    posterImage: null,
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleFileChange = (e) => {
    setFormData({ ...formData, posterImage: e.target.files[0] });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Here you would typically send the data to your backend
    console.log("Tournament Data:", formData);
    alert("Tournament created successfully!");
    navigate("/");
  };

  return (
    <div className="form-container">
      <h2>Add New Tournament</h2>
      <form onSubmit={handleSubmit} className="tournament-form">
        <div className="form-row">
          <div className="form-group">
            <label htmlFor="name">Tournament Name</label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
            />
          </div>
          <div className="form-group">
            <label htmlFor="sportId">Sport Type</label>
            <select
              id="sportId"
              name="sportId"
              value={formData.sportId}
              onChange={handleChange}
              required
            >
              <option value="">Select Sport</option>
              <option value="4">Cricket</option>
              <option value="1">Football</option>
              <option value="6">Volleyball</option>
            </select>
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="location">Location</label>
            <input
              type="text"
              id="location"
              name="location"
              value={formData.location}
              onChange={handleChange}
              required
            />
          </div>
          <div className="form-group">
            <label htmlFor="state">State</label>
            <input
              type="text"
              id="state"
              name="state"
              value={formData.state}
              onChange={handleChange}
              required
            />
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="district">District</label>
            <input
              type="text"
              id="district"
              name="district"
              value={formData.district}
              onChange={handleChange}
              required
            />
          </div>
          <div className="form-group">
            <label htmlFor="groundName">Ground Name</label>
            <input
              type="text"
              id="groundName"
              name="groundName"
              value={formData.groundName}
              onChange={handleChange}
              required
            />
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="date">Tournament Date</label>
            <input
              type="date"
              id="date"
              name="date"
              value={formData.date}
              onChange={handleChange}
              required
            />
          </div>
          <div className="form-group">
            <label htmlFor="lastRegistrationDate">Last Registration Date</label>
            <input
              type="date"
              id="lastRegistrationDate"
              name="lastRegistrationDate"
              value={formData.lastRegistrationDate}
              onChange={handleChange}
              required
            />
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="entryFee">Entry Fee (₹)</label>
            <input
              type="number"
              id="entryFee"
              name="entryFee"
              value={formData.entryFee}
              onChange={handleChange}
              min="0"
              required
            />
          </div>
          <div className="form-group">
            <label htmlFor="prizeAmount">Prize Amount (₹)</label>
            <input
              type="number"
              id="prizeAmount"
              name="prizeAmount"
              value={formData.prizeAmount}
              onChange={handleChange}
              min="0"
              required
            />
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="maxTeams">Maximum Teams</label>
            <input
              type="number"
              id="maxTeams"
              name="maxTeams"
              value={formData.maxTeams}
              onChange={handleChange}
              min="1"
              required
            />
          </div>
          <div className="form-group">
            <label htmlFor="posterImage">Upload Poster Image</label>
            <input
              type="file"
              id="posterImage"
              name="posterImage"
              onChange={handleFileChange}
              accept="image/*"
              required
            />
          </div>
        </div>

        <button type="submit" className="btn btn-primary">
          Create Tournament
        </button>
      </form>
    </div>
  );
};

export default AddTournament;