const mongoose = require('mongoose')
const connection = async (constr)=>{
    try{
        const dbres = await mongoose.connect(constr)
        console.log("Database Connected")
    }
    catch(err){
        console.log(err)
    }
    
}

module.exports = {connection};