import express from 'express'
import { is_auth, login, logOut, register, send_Reset_Otp, sendVerify_Otp, verify_Account, verify_resetOtp } from '../Controllers/Authencontroller.js'
import userAuth from '../Middleware/userAuth.js'
const router=express.Router()

router.get('/',(req,res) => {
    res.send('welcome')
})
router.post('/register',register)
router.post('/login',login)
router.post('/logout',logOut)
router.post('/send-verify-Otp',userAuth,sendVerify_Otp)
router.post('/verify-account',userAuth,verify_Account)
router.post('/is-auth',userAuth,is_auth)
router.post('/send-resetOtp',send_Reset_Otp)
router.post('/verify-resetOtp',verify_resetOtp)

export default router

