import { useState } from 'react'
import { useEffect } from 'react'
import axios from 'axios'
import './App.css'

function App() {
  const [students, setStudents] = useState([])
  const [formData, setFormData] = useState({ name: '', age: '', grade: '' })

  useEffect(() => {
    axios.get('http://localhost:5172/students')
      .then(response => {
        console.log(response.data)
        setStudents(response.data)
      })
      .catch(error => console.error(error))
  }, [])

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = (e) => { 
    e.preventDefault()
    
    axios.post('http://localhost:5172/students', formData)
      .then(res => {
        setStudents([...students, res.data])
        setFormData({ name: '', age: '', grade: '' })
      })
      .catch(error => console.error(error))
  }

  return (
    <div className="App">
      <form onSubmit={handleSubmit}>
        <input type="text" name="name" placeholder="Name" value={formData.name} onChange={handleChange} />
        <input type="number" name="age" placeholder="Age" value={formData.age} onChange={handleChange} />
        <input type="text" name="grade" placeholder="Grade" value={formData.grade} onChange={handleChange} />
        <button type="submit">Add Student</button>
      </form>
      <ul>
        {students.map((s, i) => (
          <li key={i}>{s.name} - {s.age} - {s.grade}</li>
        ))}
      </ul>
    </div>
  )
}

export default App
