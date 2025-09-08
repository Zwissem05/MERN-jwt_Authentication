import express from 'express'
import userAuth from '../Middleware/userAuth.js'
import getUserData from '../Controllers/UserController.js'

const router=express.Router()

router.post('/data',userAuth,getUserData)

export default router