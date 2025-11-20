import React, { useEffect, useState } from "react";

export default function StudentPage() {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("http://localhost:5000/students") // call your Express API
      .then((res) => res.json())
      .then((data) => {
        setStudents(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching students:", err);
        setLoading(false);
      });
  }, []);

  if (loading) return <p>Loading...</p>;

  return (
    <div style={{ padding: "50px" }}>
      <h2>Student Page</h2>
      <table border="1" cellPadding="10" style={{ borderCollapse: "collapse", width: "100%" }}>
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Department ID</th>
            <th>Email</th>
            <th>Contact</th>
            <th>Admission Year</th>
          </tr>
        </thead>
        <tbody>
          {students.map((student) => (
            <tr key={student.student_id}>
              <td>{student.student_id}</td>
              <td>{student.name}</td>
              <td>{student.department_id}</td>
              <td>{student.email}</td>
              <td>{student.contact}</td>
              <td>{student.admission_year}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
