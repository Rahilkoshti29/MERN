import React, { useState } from "react";
const ApplicationRow = ({ application, onUpdateStatus }) => {
  const [editing, setEditing] = useState(false);
  const [newStatus, setNewStatus] = useState(application.status);
  const handleSave = () => {
    onUpdateStatus(application._id, newStatus);
    setEditing(false);
  };
  return (
    <tr>
      <td>{application.applicantName}</td>
      <td>{application.position}</td>
      <td>
        {editing ? (
          <select
            value={newStatus}
            onChange={(e) => setNewStatus(e.target.value)}
            className="form-select"
          >
            <option value="Applied">Applied</option>
            <option value="Shortlisted">Shortlisted</option>
            <option value="Interviewed">Interviewed</option>
            <option value="Selected">Selected</option>
            <option value="Rejected">Rejected</option>
          </select>
        ) : (
          application.status
        )}
      </td>
      <td>{application.email}</td>
      <td>
        {editing ? (
          <button className="btn btn-success btn-sm" onClick={handleSave}>
            Save
          </button>
        ) : (
          <button
            className="btn btn-warning btn-sm"
            onClick={() => setEditing(true)}
          >
            Update Status
          </button>
        )}
      </td>
    </tr>
  );
};
export default ApplicationRow;
