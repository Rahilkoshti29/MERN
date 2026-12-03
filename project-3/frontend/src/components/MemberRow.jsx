import React from "react";
const MemberRow = ({ member, onDelete }) => {
  return (
    <tr>
      <td>{member.fullName}</td>
      <td>{member.membershipType}</td>
      <td>{member.joinDate.slice(0, 10)}</td>
      <td>
        <button
          className="btn btn-danger btn-sm"
          onClick={() => onDelete(member._id)}
        >
          Delete
        </button>
      </td>
    </tr>
  );
};
export default MemberRow;
