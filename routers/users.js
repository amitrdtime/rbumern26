import express from 'express'
const router = express.Router()
import bodyParser from 'body-parser'  
import User from '../models/User.js'  
// // middleware that is specific to this router
// const timeLog = (req, res, next) => {
//   console.log('Time: ', Date.now())
//   next()
// }
// router.use(timeLog)
router.use(bodyParser.json())

import validate from '../middlewares/validate.js';
import createUserSchema  from '../validators/user-validation.js';

router.post('/addusers', validate(createUserSchema), (req, res) => {
    console.log(req.body)
    res.send(req.body)
})

router.get('/getusers', (req, res) => {
   let UserDetails= User.find()
  res.json(UserDetails)
})

router.delete('/deleteusers/:sid', (req, res) => {
    console.log(req.params.sid)
    res.send(req.params.sid)
})

export default router
