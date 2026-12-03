import React, { useState, useEffect } from "react";
import axios from "axios";
import MemberRow from "../components/MemberRow";
const ViewMembersPage = () => {
  const [members, setMembers] = useState([]);
  useEffect(() => {
    axios
      .get("http://localhost:3000/members")
      .then((res) => setMembers(res.data))
      .catch((error) => console.log(error));
  }, []);
  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this member?")) {
      axios
        .delete("http://localhost:3000/members/" + id)
        .then(() => setMembers(members.filter((item) => item._id !== id)))
        .catch((error) => console.log(error));
    }
  };
  return (
    <div>
      <h2>All Members</h2>
      <table border="1" cellPadding="10">
        <thead>
          <tr>
            <th>Full Name</th>
            <th>Membership Type</th>
            <th>Join Date</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {members.length > 0 ? (
            members.map((member) => (
              <MemberRow
                key={member._id}
                member={member}
                onDelete={handleDelete}
              />
            ))
          ) : (
            <tr>
              <td colSpan="4">No members found</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};
export default ViewMembersPage;
