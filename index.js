import express from 'express'

const app = express()

import usersRouter from './routers/users.js'
import studentsRouter from './routers/students.js'  

app.use('/users', usersRouter)
app.use('/students', studentsRouter)

app.listen(5000, () => {
  console.log('Server is running on http://localhost:5000')
})