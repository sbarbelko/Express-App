const express = require('express')
const {
  getTasks,
  createTasks,
  getTaskById
} = require('./controllers/taskController')

const app = express()
app.use(express.json())

app.get('/tasks', getTasks)
app.post('/tasks', createTasks)
app.get('/tasks/:id', getTaskById)

module.exports = app
