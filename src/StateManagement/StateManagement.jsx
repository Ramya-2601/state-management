import { useState } from "react";
export function StateManagement() {
  const [count] = useState(300);
  const [candidateName] = useState("Saravanan");
  const [candidateScore] = useState(25.0);
  const [candidateSubject] = useState([
    "Tamil",
    "English",
    "social",
    "science",
  ]);
  const [studentList] = useState([
    {
      studentId: 124,
      studentName: "Ramya",
    },
    {
      studentId: 125,
      studentName: "Raj",
    },
  ]);
  return (
    <div>
      <h1>StateManagement</h1>
      <p>count:{count}</p>
      <p>Candidate Name:{candidateName}</p>
      <p>Candidate Score:{candidateScore}</p>
      <p>Subject</p>
      <ul className="Subject-list">
        {candidateSubject && candidateSubject.length != 0 ? (
          candidateSubject.map((value, index) => {
            return <li key={index}>{value}</li>;
          })
        ) : (
          <li>Currently no subject found</li>
        )}
      </ul>

      <table border={2}>
        <thead>
          <th>Student ID</th>
          <th>Student Name</th>
        </thead>
        <tbody>
          {studentList && studentList.length != 0 ? (
            studentList.map((value, index) => {
              const { studentId, studentName } = value;
              return (
                <tr key={studentId}>
                  <td>{studentId}</td>
                  <td>{studentName}</td>
                </tr>
              );
            })
          ) : (
            <tr>
              <td colSpan={2}>No records found</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
