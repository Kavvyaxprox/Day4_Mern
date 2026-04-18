const express = require('express')
const mongoose = require('mongoose')
const cors = require('cors')

const app = express()

// Middleware
app.use(express.json())
app.use(cors({
  origin: 'http://localhost:5173',
  credentials: true
}))

// MongoDB Connection
mongoose.connect('mongodb+srv://prajapatikavvya_db_user:Kavvya123Pr@cluster0.wcsdzcy.mongodb.net/?appName=Cluster0')
  .then(() => {
    console.log('MongoDB is connected')
  })
  .catch((err) => {
    console.error('Error connecting to MongoDB:', err)
  })

// Student Schema
const StudentSchema = new mongoose.Schema({
  name: String,
  age: Number,
  grade: String
})

const Student = mongoose.model('Student', StudentSchema)

// Routes
app.get('/', (req, res) => {
  res.send('Api Working!')
})

app.get('/students', async (req, res) => {
  try {
    const students = await Student.find()
    res.json(students)
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

app.post('/students', async (req, res) => {
  try {
    const newStudent = new Student(req.body)
    await newStudent.save()
    res.json(newStudent)
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

// Start Server
app.listen(5000, () => {
  console.log('Server is running on port 5000')
})
    

