import express from 'express'
const router = express.Router()
import bodyParser from 'body-parser'    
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

router.get('/getusers/:id/:name/:phone', (req, res) => {
  res.send(req.params.name + ' ' + req.params.id + ' ' + req.params.phone)
})

router.delete('/deleteusers/:sid', (req, res) => {
    console.log(req.params.sid)
    res.send(req.params.sid)
})

export default router
