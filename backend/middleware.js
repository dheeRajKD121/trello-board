
const jwt = require("jsonwebtoken")

function authMiddleware(req,res,next){
    const token = req.headers.token;
    const decode= jwt.verify(token,"atlasionsupersecret3454645password")
    const userId= decode.userId
    if(!token){
        res.status(403).send({
            message:"You are not logged in."
        })
        return;
    }
   
    if(userId){
        req.userId= userId;
        next()
    }else{
        res.status(403).json({
            message:"Token is incorrect"
        })
    }
}

module.exports = {
    authMiddleware:authMiddleware
}