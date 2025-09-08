import jwt from 'jsonwebtoken'
const userAuth= async (req,res,next) =>{
    const {token}=req.cookies;

    if(!token){
        return res.json({success:false,message:"cookie non trouve "})
    }
    try{
        const tokenDecode= jwt.verify(token,process.env.Jwt_Token)

        if (tokenDecode._id)
        {
            req.body.userId=tokenDecode._id
        }
        else
        return res.json({success:false,message:"Not Authorized.login Again"})

        next();


    }
    catch(err){

    return res.json({success:false,message:err.message})
}

}
export default userAuth