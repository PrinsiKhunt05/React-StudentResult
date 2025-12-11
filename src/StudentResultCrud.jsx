import React, { useState } from 'react'

function StudentResultCrud() {
const [name, setName] = useState("");
  const [subject1, setSubject1] = useState("");
  const [subject2, setSubject2] = useState("");
  const [subject3, setSubject3] = useState("");
  const [students, setStudents] = useState([]);
  const [editId, setEditId] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!name || !subject1 || !subject2 || !subject3) return;

    const marks1 = Number(subject1);
    const marks2 = Number(subject2);
    const marks3 = Number(subject3);

    const total = marks1 + marks2 + marks3;
    const percentage = (total / 300) * 100;
    const min = Math.min(marks1, marks2, marks3);
    const max = Math.max(marks1, marks2, marks3);

    const student = {
      name,
      subject1: marks1,
      subject2: marks2,
      subject3: marks3,
      total,
      percentage,
      min,
      max,
    };

    if (editId !== null) {
      const updated = [...students];
      updated[editId] = student;
      setStudents(updated);
      setEditId(null);
    } else {
      setStudents([...students, student]);
    }

    setName("");
    setSubject1("");
    setSubject2("");
    setSubject3("");
  };

  const handleEdit = (student, index) => {
    setName(student.name);
    setSubject1(student.subject1);
    setSubject2(student.subject2);
    setSubject3(student.subject3);
    setEditId(index);
  };

  const handleDelete = (index) => {
    const temp = [...students];
    temp.splice(index, 1);
    setStudents(temp);
  };
  return (
   <>
    <div style={{ padding: "20px" }}>
      <h2>Student Result CRUD</h2>

      <form onSubmit={handleSubmit} style={{ marginBottom: "20px" }}>
        <input
          type="text"
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />{" "}
        <input
          type="number"
          placeholder="Subject 1"
          value={subject1}
          onChange={(e) => setSubject1(e.target.value)}
        />{" "}
        <input
          type="number"
          placeholder="Subject 2"
          value={subject2}
          onChange={(e) => setSubject2(e.target.value)}
        />{" "}
        <input
          type="number"
          placeholder="Subject 3"
          value={subject3}
          onChange={(e) => setSubject3(e.target.value)}
        />{" "}
        <button type="submit">{editId !== null ? "Update" : "Submit"}</button>
      </form>

      <table border="1" cellPadding="5" style={{ width: "100%", textAlign: "center" }}>
        <thead>
          <tr>
            <th>Name</th>
            <th>Sub 1</th>
            <th>Sub 2</th>
            <th>Sub 3</th>
            <th>Total</th>
            <th>%</th>
            <th>Min</th>
            <th>Max</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {students.length === 0 ? (
            <tr>
              <td colSpan="9">No students added</td>
            </tr>
          ) : (
            students.map((student, index) => (
              <tr key={index}>
                <td>{student.name}</td>
                <td>{student.subject1}</td>
                <td>{student.subject2}</td>
                <td>{student.subject3}</td>
                <td>{student.total}</td>
                <td>{student.percentage.toFixed(2)}</td>
                <td>{student.min}</td>
                <td>{student.max}</td>
                <td>
                  <button onClick={() => handleEdit(student, index)}>Edit</button>{" "}
                  <button onClick={() => handleDelete(index)}>Delete</button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>    
   </>
  )
}

export default StudentResultCrud
