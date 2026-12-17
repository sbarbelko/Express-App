const { v4: uuidv4 } = require('uuid')

const tasks = [
  {
    id: uuidv4(),
    taskName: 'Task1',
    taskDescription: 'Go here, do this'
  },
  {
    id: '2',
    taskName: 'Task2',
    taskDescription: 'Go here, do smth'
  }
]

module.exports.getTasks = (req, res) => {
  res.status(200).send(tasks)
}

module.exports.createTasks = (req, res) => {
  const { body } = req

  tasks.push({ ...body, id: uuidv4() })

  res.status(201).send(tasks)
}

module.exports.getTaskById = (req, res) => {
  const taskId = req.params.id
  const foundTask = tasks.find(t => t.id === taskId)

  if (foundTask) {
    res.status(200).send(foundTask)
  } else {
    res.status(404).send('Task not found')
  }
}

module.exports.updateTaskById = (req, res) => {
  const { body } = req
  const taskId = req.params.id
  const foundTask = tasks.findIndex(t => t.id === taskId)

  if (foundTask === -1) {
    res.status(404).send('Task not found')
  } else {
    tasks[foundTask] = { ...tasks[foundTask], ...body }
    res.status(200).send(tasks[foundTask])
  }
}

module.exports.deleteTaskById = (req, res) => {
  const taskId = req.params.id
  const foundTask = tasks.findIndex(t => t.id === taskId)

  if (foundTask === -1) {
    res.status(404).send('Task not found')
  } else {
    tasks.splice(foundTask, 1)
    res.status(204).send()
  }
}
