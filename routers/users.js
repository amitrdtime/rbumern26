import express from 'express'
const router = express.Router()
import bodyParser from 'body-parser'  
import User from '../models/User.js' 
import mongoose from "mongoose"; 
// // middleware that is specific to this router
// const timeLog = (req, res, next) => {
//   console.log('Time: ', Date.now())
//   next()
// }
// router.use(timeLog)
router.use(bodyParser.json())

import validate from '../middlewares/validate.js';
import createUserSchema  from '../validators/user-validation.js';

router.post('/adduser', validate(createUserSchema), async (req, res) => {
    console.log(req.body)
    
     const insertResult = await User.insertMany(req.body);
    console.log(insertResult);
   
    res.send(insertResult)
})

router.get('/getusers', async (req, res) => {
   const users = await User.find();
   console.log(users)
  res.json(users)
})

router.get('/getuserbyid/:id', async (req, res) => {
   const userId = req.params.id;
   console.log(userId);
 
   const uid = new mongoose.Types.ObjectId(userId);
   const users = await User.find({ _id: uid });
   console.log(users)
  res.json(users)
})

router.delete('/deleteusers/:sid', (req, res) => {
    console.log(req.params.sid)
    res.send(req.params.sid)
})

export default router
