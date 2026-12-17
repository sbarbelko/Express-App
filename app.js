const express = require('express')
const { getTasks } = require('./controllers/taskController')

const app = express()

app.get('/tasks', getTasks)

module.exports = app
