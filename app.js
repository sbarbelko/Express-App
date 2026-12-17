const express = require('express')
const {
  getTasks,
  createTasks,
  getTaskById,
  updateTaskById
} = require('./controllers/taskController')

const app = express()
app.use(express.json())

app.get('/tasks', getTasks)
app.post('/tasks', createTasks)
app.get('/tasks/:id', getTaskById)
app.patch('/tasks/:id', updateTaskById)

module.exports = app
