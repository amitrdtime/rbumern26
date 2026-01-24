import express from 'express'
import dotenv from 'dotenv'
dotenv.config()

const app = express()

import usersRouter from './routers/users.js'
import studentsRouter from './routers/students.js'  


import connectDB from './config/mongodb.js'

connectDB();

app.use((req,res,next)=>{
  console.log('Request URL:', process.env.DBNAME);
  next();
})

connectDB()
.then(() => {
  app.use('/users', usersRouter)
  app.use('/students', studentsRouter)

  app.listen(5000, () => {
    console.log('Server is running on http://localhost:5000')
  })
}).catch((error) => {
  console.error('MongoDB connection error:', error);
});

