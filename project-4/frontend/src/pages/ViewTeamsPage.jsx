import React, { useState, useEffect } from "react";
import axios from "axios";
import TeamRow from "../components/TeamRow";
const ViewTeamsPage = () => {
  const [teams, setTeams] = useState([]);
  const [categoryFilter, setCategoryFilter] = useState("All");
  useEffect(() => {
    axios
      .get("http://localhost:3000/teams")
      .then((res) => setTeams(res.data))
      .catch((error) => console.log(error));
  }, []);
  const visibleTeams = teams.filter(
    (team) => categoryFilter === "All" || team.category === categoryFilter,
  );
  return (
    <div>
      <h2>All Teams</h2>
      <select
        value={categoryFilter}
        onChange={(e) => setCategoryFilter(e.target.value)}
        className="form-select mb-3 w-auto d-inline-block me-2"
      >
        <option value="All">All Categories</option>
        <option value="Junior">Junior</option>
        <option value="Senior">Senior</option>
      </select>
      <table border="1" cellPadding="10">
        <thead>
          <tr>
            <th>Team ID</th>
            <th>Team Name</th>
            <th>Coach</th>
            <th>Category</th>
            <th>Players Count</th>
          </tr>
        </thead>
        <tbody>
          {visibleTeams.length > 0 ? (
            visibleTeams.map((team) => <TeamRow key={team._id} team={team} />)
          ) : (
            <tr>
              <td colSpan="5">No teams found</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};
export default ViewTeamsPage;
