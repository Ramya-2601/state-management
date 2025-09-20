import { useState } from "react";

export function UpdateState() {
  const [incrementCount, setIncrementCount] = useState(0);
  const [decrementCount, setDecrementCount] = useState(100);
  const [studentList, setStudentList] = useState([
    {
      sId: 123,
      sName: "Rahul",
      department: "ECE",
    },
    {
      sId: 124,
      sName: "Rajini",
      department: "EEE",
    },
  ]);
  function increment1() {
    setIncrementCount(incrementCount + 1);
  }
  function increment5() {
    setIncrementCount(incrementCount + 5);
  }
  const buttonStyle = {
    border: "none",
    padding: "16px 32px",
    fontSize: "16px",
    margin: "4px 2px",
    cursor: "pointer",
    textAlign: "center",
    textDecoration: "none",
    display: "inline-block",
    transitionDuration: "0.4s",
  };
  const addStudent = () => {
    const newStudent = {
      sId: 125,
      sName: "Rakshitha",
      department: "CSE",
    };
    setStudentList([...studentList, newStudent]);
  };
  return (
    <>
      <div>
        <h1>Update State Learning</h1>
        <p>Count: {incrementCount}</p>
        <p>Decrement count: {decrementCount}</p>
        <button
          style={{
            ...buttonStyle,
            backgroundColor: "Green",
          }}
          onClick={increment1}
        >
          Increment count1
        </button>
        <button
          style={{
            ...buttonStyle,
            backgroundColor: "Green",
          }}
          onClick={increment5}
        >
          Increment count5
        </button>
        <button
          style={{
            ...buttonStyle,
            backgroundColor: "red",
          }}
          onClick={() => setDecrementCount(decrementCount - 1)}
        >
          Decrement count1
        </button>

        <button
          style={{
            ...buttonStyle,
            backgroundColor: "red",
          }}
          onClick={() => setDecrementCount(decrementCount - 5)}
        >
          Decrement count5
        </button>
      </div>

      <div>
        <h1 style={{ color: "maroon" }}>Add and Update in StudentList</h1>
        <table border={"2"}>
          <thead>
            <th>Student ID</th>
            <th>Student Name</th>
            <th>Department</th>
          </thead>
          <tbody>
            {studentList && studentList.length != 0 ? (
              studentList.map((value, index) => {
                const { sId, sName, department } = value;
                return (
                  <tr key={sId}>
                    <td>{sId}</td>
                    <td>{sName}</td>
                    <td>{department}</td>
                  </tr>
                );
              })
            ) : (
              <tr>
                <td colspan="3">No Records found</td>
              </tr>
            )}
          </tbody>
        </table>
        <button
          style={{
            ...buttonStyle,
            backgroundColor: "blue",
          }}
          onClick={addStudent}
        >
          Add Student
        </button>
      </div>
    </>
  );
}
