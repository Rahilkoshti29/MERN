import React from "react";
const TeamRow = ({ team }) => {
  return (
    <tr>
      <td>{team.teamId}</td>
      <td>{team.teamName}</td>
      <td>{team.coach}</td>
      <td>{team.category}</td>
      <td>{team.playersCount}</td>
    </tr>
  );
};
export default TeamRow;
