import mongoose from 'mongoose'
import User from '../Model/User.js'
import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'
import transporter from '../config/nodemailer.js'

//Function to register
export const register = async (req, res) => {
    const { name, email, password } = req.body
    //Missing Information
    if (!name || !email || !password)
        return res.json({ success: false, message: 'missing information' })

    try {
        //Checking if the user already exists
        const chekinguser = await User.findOne({ email: email })
        if (chekinguser)
            return res.json({ success: false, message: 'Email already exists' })
        //hashing the code
        const salt = await bcrypt.genSalt(10)
        const hashedCode = await bcrypt.hash(password, salt)

        //Creating the new  user
        const user = new User(
            {
                name: name,
                email: email,
                password: hashedCode,
            })
        await user.save()


        //Generating the token
        const token = jwt.sign({ _id: user._id }, process.env.Jwt_Token, { expiresIn: '7d' });
        res.cookie('token', token, {
            httpOnly: true,
            secure: process.env.NODE_ENV == 'production',
            sameSite: process.env.NODE_ENV == 'production' ? 'none' : 'strict',
            maxAge: 7 * 24 * 60 * 60 * 1000,

        })
        //Sending the email
        const mailOptions = {
            from: process.env.SENDER_EMAIL,
            to: email,
            subject: "GreatStack",
            text: ` Welcome to Our App GreatStack!!!
              your acount has been created with email id: ${email}`
        };

        await transporter.sendMail(mailOptions);
        return res.json({ success: true, message: 'Succes register' })
    }
    catch (err) {
        res.json({ success: false, message: err.message })
    }
}








//Function to login 
export const login = async (req, res) => {
    const { email, password } = req.body
    //Missing Information
    if (!email || !password)
        return res.json({ success: false, message: 'missing information' })

    try {
        // checking if the email exists
        const user = await User.findOne({ email: email })
        if (!user)
            return res.json({ success: false, message: 'Email or password Invalid' })
        //cheking the password
        const isMatch = await bcrypt.compare(password, user.password)
        if (!isMatch)
            return res.json({ success: false, message: 'Email or password Invalid' })
        //giving the token
        const token = jwt.sign({ _id: user._id }, process.env.Jwt_Token)
        res.cookie('token', token, {
            httpOnly: true,
            secure: process.env.NODE_ENV == 'production',
            sameSite: process.env.NODE_ENV == 'production' ? 'none' : 'strict',
            maxAge: 7 * 24 * 60 * 60 * 1000
        })
        res.json({ success: true, message: 'logged succifully' })

    }
    catch (err) {
        res.json({ succes: false, message: err.message })
    }
}





//Function to logOut
export const logOut = async (req, res) => {
    try {
        //clear the token
        res.clearCookie('token', {
            httpOnly: true,
            secure: process.env.NODE_ENV == 'production',
            sameSite: process.env.NODE_ENV == 'production' ? 'none' : 'strict',
        })

        return res.json({ succes: true, messge: 'logged out' })

    }
    catch (err) {
        res.json({ success: false, message: err.message })
    }

}


//Function tos end the Otp password
export const sendVerify_Otp = async (req, res) => {
    try {
        const { userId } = req.body;
        const user = await User.findById(userId)
        if (user.isAccountVerfied) {
            return res.json({ success: false, message: "Account Already verified" })
        }

        const otp = String(Math.floor(100000 + Math.random() * 900000));
        user.Otp = otp
        user.OtpExpiresAt = Date.now() + 24 * 60 * 60 * 1000
        await user.save();

        //sending the Otp  password
        const mailOptions = {
            from: process.env.SENDER_EMAIL,
            to: user.email,
            subject: "Otp password",
            text: ` Welcome to Our App GreatStack!!!
            your otp is : ${otp}`
        };

        await transporter.sendMail(mailOptions);

        return res.json({ success: true, message: "Verification Otp is send succefully !" })


    }
    catch (err) {
        res.json({ success: false, message: err.message })
    }

}

//Function to verify the Otp
export const verify_Account = async (req, res) => {

    const { userId, user_Otp } = req.body;

    //Missing Infomation
    if (!userId || !user_Otp)
        return res.json({ success: false, message: 'Missing information' })

    try {
        const user = await User.findById(userId)
        if (!user) return res.json({ success: false, message: 'User not found' })

        if (user.Otp == '' || user_Otp !== user.Otp)
            return res.json({ success: false, message: 'Verification Otp is failed' })

        if (user.OtpExpiresAt < Date.now())
            return res.json({ success: false, message: 'Otp Expired' })

        user.isAccountVerfied = true;
        user.Otp = ''
        user.OtpExpiresAt = 0
        await user.save();

        return res.json({ success: true, message: "Email verified succufuly !" })
    }
    catch (err) {
        return res.json({ success: false, message: err.message })

    }



}


//Fuction to verify if the user is auth

export const is_auth = async (req, res) => {
    try {
        return res.json({ succes: true })
    }
    catch (err) {
        res.json({ success: false, message: err.message })
    }
}

//Function to send Reset Otp
export const send_Reset_Otp = async (req, res) => {
    const { email } = req.body;
    if (!email)
        res.json({ success: false, message: 'Email is required' })
    try {
        const user = await User.findOne({ email: email })
        if (!user)
            res.json({ success: false, message: 'User not found' })

        const otp = String(Math.floor(100000 + Math.random() * 900000));
        user.ResetOtp = otp
        user.ResetOtpExpiresAt = Date.now() + 15 * 60 * 1000
        await user.save();

        //sending the Otp  password
        const mailOptions = {
            from: process.env.SENDER_EMAIL,
            to: user.email,
            subject: "Otp reset password",
            text: ` Welcome to Our App GreatStack!!!
            your otp reset password is : ${otp}`
        };

        await transporter.sendMail(mailOptions);

        res.json({ success: true, message: 'Reset Otp is send succufuly !' })

    }
    catch (err) {

        res.json({ success: false, message: err.message })

    }

}

//Function to verify the Otp rest password
export const verify_resetOtp = async (req, res) => {
    const { email, resetOtp, newPassword } = req.body
    if (!email)
        res.json({ success: false, message: 'Missing Information:email' })
    if (!resetOtp)
        res.json({ success: false, message: 'Missing Information:Otp' })

    if (!newPassword)
        res.json({ success: false, message: 'Missing Information:password' })

    try {
        const user = await User.findOne({ email: email })
        if (!user)
            return res.json({ success: false, message: 'User not found' })
        if (user.ResetOtp == '' || user.ResetOtp !== resetOtp) {
            console.log(user.ResetOtp, resetOtp)

            return res.json({ success: false, message: ' Reset Otp invalid' })
        }

        if (user.ResetOtpExpiresAt < Date.now())
            return res.json({ success: false, message: ' Reset Otp expired. Try Again!' })

        const salt = await bcrypt.genSalt(10)
        const hashedCode = await bcrypt.hash(newPassword, salt)

        user.password = hashedCode
        user.resetOtp = ''
        user.ResetOtpExpiresAt = 0
        await user.save();
        return res.json({ success: true, message: ' Reset password is done succufuly' })



    }
    catch (err) {
        return res.json({ success: false, message: err.message })

    }



}

