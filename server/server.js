
const express = require('express')
const cors = require('cors')
require('dotenv').config()

const app = express()
const PORT = process.env.PORT || 5000

// Middleware
app.use(cors())
app.use(express.json())

// Home route
app.get('/', (req, res) => {
  res.send('Aster Academy Backend is running!')
})

// Receive student enquiries
app.post('/api/enquiries', (req, res) => {
  const { name, email, phone, course, message } = req.body

  // Validate required fields
  if (!name || !email || !course || !message) {
    return res.status(400).json({
      success: false,
      message: 'Please provide all required information.'
    })
  }

  // Validate email format
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

  if (!emailPattern.test(email)) {
    return res.status(400).json({
      success: false,
      message: 'Please provide a valid email address.'
    })
  }

  // Display enquiry in the backend terminal
  console.log('New student enquiry:')
  console.log({
    name,
    email,
    phone,
    course,
    message
  })

  // Send response to frontend
  res.status(201).json({
    success: true,
    message: 'Your enquiry has been received successfully!'
  })
})

// Start server
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`)
})
