// import React from 'react'
// import { useOutletContext } from 'react-router'
// import ApplicationRow from '../components/ApplicationRow'
// const ViewApplicationsPage = () => {
//  const { applications, setApplications } = useOutletContext()
//  const handleUpdateStatus = (id, status) => {
//  // API-LATER: call the update-status API (PUT) here, then update the list
//  setApplications(applications.map((item) => (item._id === id ? { ...item, status } : item)))
//  }
//  return (
//  <div>
//  <h2>All Applications</h2>
//  <table border="1" cellPadding="10">
//  <thead>
//  <tr>
//  <th>Applicant Name</th>
//  <th>Position</th>
//  <th>Status</th>
//  <th>Email</th>
//  <th>Action</th>
//  </tr>
//  </thead>
//  <tbody>
//  {applications.length > 0 ? (
//  applications.map((application) => (
//  <ApplicationRow
//  key={application._id}
//  application={application}
//  onUpdateStatus={handleUpdateStatus}
//  />
//  ))
//  ) : (
//  <tr>
//  <td colSpan="5">No applications found</td>
//  </tr>
//  )}
//  </tbody>
//  </table>
//  </div>
//  )
// }
// export default ViewApplicationsPage
import React, { useState, useEffect } from "react";
import axios from "axios";
import ApplicationRow from "../components/ApplicationRow";
const ViewApplicationsPage = () => {
  const [applications, setApplications] = useState([]);
  useEffect(() => {
    axios
      .get("http://localhost:3000/applications")
      .then((res) => setApplications(res.data))
      .catch((error) => console.log(error));
  }, []);
  const handleUpdateStatus = (id, status) => {
    axios
      .put("http://localhost:3000/applications/" + id, { status })
      .then((res) =>
        setApplications(
          applications.map((item) => (item._id === id ? res.data : item)),
        ),
      )
      .catch((error) => console.log(error));
  };
  return (
    <div>
      <h2>All Applications</h2>
      <table border="1" cellPadding="10">
        <thead>
          <tr>
            <th>Applicant Name</th>
            <th>Position</th>
            <th>Status</th>
            <th>Email</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {applications.length > 0 ? (
            applications.map((application) => (
              <ApplicationRow
                key={application._id}
                application={application}
                onUpdateStatus={handleUpdateStatus}
              />
            ))
          ) : (
            <tr>
              <td colSpan="5">No applications found</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};
export default ViewApplicationsPage;
