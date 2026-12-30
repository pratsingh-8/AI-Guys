const { cat } = require("@huggingface/transformers");


const midd1 = (req,res,next)=>{
    try{
        if(!req.headers.authorization){
        return res.status(400).json({
            message:"not authorised user"
        })
        }
        const ke  = req.headers.authorization.split(" ")[1];
        req.key = ke;
        next();
    }catch(err){
        console.log(err.message)
    }
    
}

module.exports = {midd1};