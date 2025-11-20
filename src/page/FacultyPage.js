import React, { useEffect, useState } from "react";

export default function FacultyPage() {
  const [faculty, setFaculty] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("http://localhost:5000/faculty")
      .then(res => res.json())
      .then(data => {
        setFaculty(data);
        setLoading(false);
      })
      .catch(err => setLoading(false));
  }, []);

  if (loading) return <p>Loading...</p>;

  return (
    <div style={{ padding: "50px" }}>
      <h2>Faculty Page</h2>
      <table border="1" cellPadding="10" style={{ borderCollapse: "collapse", width: "100%" }}>
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Designation</th>
            <th>Department</th>
            <th>Email</th>
            <th>Contact</th>
          </tr>
        </thead>
        <tbody>
          {faculty.map(f => (
            <tr key={f.faculty_id}>
              <td>{f.faculty_id}</td>
              <td>{f.name}</td>
              <td>{f.designation}</td>
              <td>{f.department}</td>
              <td>{f.email}</td>
              <td>{f.contact}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
