import express from 'express'

import bodyParser from 'body-parser'    
const router = express.Router()

router.use(bodyParser.json())

router.use((req, res, next) => {
    console.log('Students 1 router called')
    next()
})

router.post('/addstudent', (req, res) => {
    console.log(req.body)
    res.send(req.body.fname)
})

router.get('/getstudent/:id/:name/:phone', (req, res) => {
  res.send(req.params.name + ' ' + req.params.id + ' ' + req.params.phone)
})

router.delete('/deletestudent/:sid', (req, res) => {
    console.log(req.params.sid)
    res.send(req.params.sid)
})

export default router
