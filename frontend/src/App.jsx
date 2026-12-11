import { useState } from 'react'
function App() {
  const [students, setStudents] = useState([])
  const [academicYears, setAcademicYears] = useState([])
  const [activeAcademicYear, setActiveAcademicYear] = useState('')
  const [newAcademicYear, setNewAcademicYear] = useState('')
  const [editStudentId, setEditStudentId] = useState(null)  
  const [searchTerm, setSearchTerm] = useState('')
  const [student, setStudent] = useState({
    name: '',
    fatherName: '',
    motherName: '',
    rollNumber: '',
    className: '',
    section: ''
  })
  const handleAddAcademicYear = () => {
    if (!newAcademicYear.trim()) {
      alert("Please enter an academic year!")
      return
    }
    const yearPattern = /^(\d{4})-(\d{4})$/
    const match = newAcademicYear.trim().match(yearPattern)

    if (!match || Number(match[2]) !== Number(match[1]) + 1) {
      alert("Please enter a valid academic year, e.g. 2026-2027!")
      return
    }
    if (!newAcademicYear.trim()) {
      alert("Please enter an academic year!")
      return
    }

    if (academicYears.includes(newAcademicYear.trim())) {
      alert("This academic year already exists!")
      return
    }

    setAcademicYears([...academicYears, newAcademicYear.trim()])
    setNewAcademicYear('')
  }
  const handleActivateAcademicYear = (year) => {
    setActiveAcademicYear(year)
  }
  const handleEdit = (id) => {
    const selectedStudent = students.find(
      (savedStudent) => savedStudent.id === id
    )

    setStudent(selectedStudent)
    setEditStudentId(id)
  }
  const handleCancelEdit = () => {
    setEditStudentId(null)
    setStudent({
      name: '',
      fatherName: '',
      motherName: '',
      rollNumber: '',
      className: '',
      section: ''
    })
  }
  const handleSubmit = (event) => {
    event.preventDefault()
    if (
      !student.name.trim() ||
      !student.fatherName.trim() ||
      !student.motherName.trim() ||
      !student.rollNumber.trim() ||
      !student.className ||
      !student.section
    ) {
  alert("Please fill in all student details!")
  return
}

    const normalizedRollNumber = student.rollNumber.trim()
    if (!/^\d+$/.test(normalizedRollNumber)) {
      alert("Roll number must contain digits only!")
      return
    }

    const exists = students.some(
      (savedStudent, index) =>
        savedStudent.rollNumber.trim() === normalizedRollNumber &&
        savedStudent.className === student.className &&
        savedStudent.section === student.section &&
        savedStudent.id !== editStudentId
    )

    if (exists) {
      alert("This roll number already exists!")
      return
    }

    if (editStudentId !== null) {
      const updatedStudents = students.map((savedStudent) =>
        savedStudent.id === editStudentId
          ? { ...student, id: editStudentId }
          : savedStudent
      )

      setStudents(updatedStudents)
      setEditStudentId(null)
    }
    else {
      const newStudent = {
      ...student,
      id: crypto.randomUUID()
    }

    setStudents([...students, newStudent])
  }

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
  const filteredStudents = students
    .map((student, index) => ({
      ...student,
      originalIndex: index
    }))
    .filter((student) => {
      return (
        student.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        student.rollNumber.toLowerCase().includes(searchTerm.toLowerCase())
      )
    })

  return (
    <div>
      <h1>School Result Management System</h1>
      <p>Welcome, Administrator!</p>
      <p>Total Students Saved: {students.length}</p>
      <h2>Academic Year Management</h2>
      <p>
        Active Academic Year: {activeAcademicYear || 'No academic year activated'}
      </p>

      <input
        type="text"
        placeholder="Enter academic year (e.g. 2026-2027)"
        value={newAcademicYear}
        onChange={(event) => setNewAcademicYear(event.target.value)}
      />

      <button onClick={handleAddAcademicYear}>
        Add Academic Year
      </button>
      <ul>
        {academicYears.map((year) => (
          <li key={year}>
            {year}
            <button onClick={() => handleActivateAcademicYear(year)}>
              Activate
            </button>
            <button
              onClick={() => {
                if (activeAcademicYear === year) {
                  alert("Deactivate this academic year before deleting it!")
                  return
                }
                const confirmDelete = window.confirm(
                  `Are you sure you want to delete ${year}?`
                )

                if (confirmDelete) {
                  setAcademicYears(
                    academicYears.filter((savedYear) => savedYear !== year)
                  )
                }
              }}
            >
              Delete
            </button>
          </li>
        ))}
      </ul>

      <input
        type="text"
        placeholder="Search by name or roll number"
        value={searchTerm}
        onChange={(event) => setSearchTerm(event.target.value)}
      />
      
      <button onClick={() => setSearchTerm('')}>
        Clear Search
      </button>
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
          {filteredStudents.length > 0 ? (
            filteredStudents.map((student) => (
              <tr key={student.originalIndex}>
                <td>{student.rollNumber}</td>
                <td>{student.name}</td>
                <td>{student.fatherName}</td>
                <td>{student.motherName}</td>
                <td>{student.className}</td>
                <td>{student.section}</td>
                <td>
                  <button onClick={() => handleEdit(student.originalIndex)}>
                    Edit
                  </button>
                  <button onClick={() => handleDelete(student.originalIndex)}>
                    Delete
                  </button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="7">No students found.</td>
            </tr>
          )}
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
      inputMode="numeric"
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
  <button type="submit">
    {editStudentId !== null ? 'Update Student' : 'Save Student'}
  </button>
  {editStudentId  !== null && (
    <button type="button" onClick={handleCancelEdit}>
      Cancel Edit
    </button>
  )}
  </form>
  </div>
  )
}

export default App