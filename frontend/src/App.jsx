import { useState } from 'react'
function App() {
  const [students, setStudents] = useState([])
  const [student, setStudent] = useState({
    name: '',
    fatherName: '',
    motherName: '',
    rollNumber: '',
    className: '',
    section: ''
  })
  const handleSubmit = (event) => {
    event.preventDefault()

    const exists = students.some(
      (savedStudent) => savedStudent.rollNumber === student.rollNumber
    )

    if (exists) {
      alert("This roll number already exists!")
      return
    }

    setStudents([...students, student])
    setStudent({
      name: '',
      fatherName: '',
      motherName: '',
      rollNumber: '',
      className: '',
      section: ''
    })
  }
  const handleDelete = (index) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this student?"
    )

    if (confirmDelete) {
      setStudents(students.filter((student, i) => i !== index))
    }
  }

  return (
    <div>
      <h1>School Result Management System</h1>
      <p>Welcome, Administrator!</p>
      <p>Total Students Saved: {students.length}</p>
      <table border="1">
        <thead>
          <tr>
            <th>Roll No.</th>
            <th>Student Name</th>
            <th>Father's Name</th>
            <th>Mother's Name</th>
            <th>Class</th>
            <th>Section</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {students.map((savedStudent, index) => (
            <tr key={index}>
              <td>{savedStudent.rollNumber}</td>
              <td>{savedStudent.name}</td>
              <td>{savedStudent.fatherName}</td>
              <td>{savedStudent.motherName}</td>
              <td>{savedStudent.className}</td>
              <td>{savedStudent.section}</td>
              <td>
                <button onClick={() => handleDelete(index)}>
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <form onSubmit={handleSubmit}>

    <input
      type="text"
      placeholder="Enter student name"
      value={student.name}
      onChange={(event) =>
        setStudent({
          ...student,
          name: event.target.value
        })
      }
    />
    <input
      type="text"
      placeholder="Enter father's name"
      value={student.fatherName}
      onChange={(event) =>
      setStudent({
        ...student,
        fatherName: event.target.value
      })
    }
    />
    <input
      type="text"
      placeholder="Enter mother's name"
      value={student.motherName}
      onChange={(event) =>
        setStudent({
          ...student,
          motherName: event.target.value
        })
      }
    />
    <input
      type="text"
      placeholder="Enter roll number"
      value={student.rollNumber}
      onChange={(event) =>
        setStudent({
          ...student,
          rollNumber: event.target.value
        })
      }
    />
    <p>Student Name: {student.name}</p>
    <p>Father's Name: {student.fatherName}</p>
    <p>Mother's Name: {student.motherName}</p>
    <p>Roll Number: {student.rollNumber}</p>

    <select
      value={student.className}
      onChange={(event) =>
        setStudent({
          ...student,
          className: event.target.value,
          section: ''
      })
    }
  >
    <option value="">Select Class</option>
    <option value="6">Class 6</option>
    <option value="7">Class 7</option>
    <option value="8">Class 8</option>
    <option value="9">Class 9</option>
    <option value="10">Class 10</option>
    <option value="11">Class 11</option>
    <option value="12">Class 12</option>
    </select>

  <p>Selected Class: {student.className}</p>

  {student.className && (
    <select
      value={student.section}
      onChange={(event) =>
        setStudent({
          ...student,
          section: event.target.value
        })
      }
    >
      <option value="">Select Section</option>
      <option value="A">Section A</option>
      <option value="B">Section B</option>

      {Number(student.className) >= 9 && (
        <option value="C">Section C</option>
      )}
        

    </select>
  )}
  <button type="submit">Save Student</button>
  </form>
  </div>
  )
}

export default App