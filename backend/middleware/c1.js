

const midd1 = (req,res,next)=>{
    if(!req.headers.authorization){
        return res.status(400).json({
            message:"not authorised user"
        })
    }
    const ke  = req.headers.authorization.split(" ")[1];
    req.key = ke;
    next();
}

module.exports = {midd1};