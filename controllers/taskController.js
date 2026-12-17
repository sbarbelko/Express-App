const { v4: uuidv4 } = require('uuid')

const tasks = [
  {
    id: uuidv4(),
    taskName: 'Task1',
    taskDescription: 'Go here, do this'
  },
  {
    id: '123456',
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
