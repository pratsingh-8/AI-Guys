const {Schema,model} = require('mongoose')

const userSchema = new Schema({
    name:{
        type:String, 
        required:true
    },
    mail:{
        type:String,
        required:true,
        unique:true
    },
    password:{
        type:String,
        required:true
    }
})


const mod1 = model("rag",userSchema);
module.exports  = {mod1};