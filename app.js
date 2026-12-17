const express = require('express')
const { getTasks, createTasks } = require('./controllers/taskController')

const app = express()
app.use(express.json())

app.get('/tasks', getTasks)
app.post('/tasks', createTasks)

module.exports = app
