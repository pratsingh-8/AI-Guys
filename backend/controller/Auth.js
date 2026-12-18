const {mod1} = require('..//Schema/model')
const {mod2} = require('..//Schema/chat')
const bcrypt = require('bcrypt')
const {Blob} = require('buffer')
const {Ragpipe}=require('../business/ragpipline')
const {Pdfload} = require('../rag/Pdfloader')
const {ObjectId} = require('mongodb')
const jwt = require('jsonwebtoken')
const dotenv = require('dotenv')
const {child1} = require('../business/b1')
let c1 = new child1()
let pdf = new Pdfload();
dotenv.config();
const dbupdate= async(id,data)=>{
    if(data.role === 'user'){
        return await mod2.findByIdAndUpdate(id,{$push:{chats:data}},{returnDocument:'after'})
    }
    await mod2.findByIdAndUpdate(id,{$push:{chats:data}},{returnDocument:'after'})
    return     

}
const registration = async (req,res)=>{
    try{
        console.log(1);
        const data = req.body;
        const bpass = await bcrypt.hash(data.password,10);
        const reg = await mod1.create(
            {
                name : data.name,
                mail : data.email,
                password : bpass,
            }
        )
        res.status(201).json({
            success:true,
            messgae:"Registered"
        })
    }
    catch(err){
        res.status(400).json({
            success:false,
            message:err.message
        })
    }
}
const login = async (req,res)=>{
    try{
        console.log(2);
        const {name,email,password} = req.body;
        const user = await mod1.findOne({mail:email})
        if(!user){
            return (res.status(404).json({
                success:false,
                message:"NO user Found",
            }))
        }
        const match = bcrypt.compare(password,user.password)
        if(!match){
            return (res.status(401).json({
                    success:true,
                    message:"Wrong Password"
            }))
        }

        const Token = await jwt.sign({
            id:user._id,
            email:user.mail
        },process.env.jwt,{
            expiresIn:"1d"
        },)
        return res.status(200).json({
            message:true,
            Token
        })

    }
    catch(err){
        res.status(500).json({
            success:false,
            message:err.message
        })
    }
}
const newchat = async(req,res)=>{
    try{
        const token = req.key
        const user = jwt.verify(token,process.env.jwt);
        console.log(user)
        const resp = await mod2.create({
            userid:user.id,
            chat:[]
        })
        res.status(201).json({
            message:'success',
            id:resp._id
        })
    }
    catch(err){
        console.log(err.message)
    }
}
const upload = async(req,res)=>{
    try{
        const buffer = req.file.buffer
        const blob = new Blob([buffer],{
            type:'application/pdf'
        })
        await Ragpipe(blob)

    }catch(err){
        console.log(err.message);
    }
}
const chatting = async(req,res)=>{
    try{
        const {id} = req.params;
        const {user}= req.body;
        const data = {role:'user',content:user};
        const upchat = await dbupdate(id,data);
        const ai_cont = await c1.llmcall(upchat.chats)
        const ai_res = {role:'system',content:ai_cont}
        await dbupdate(id,ai_res);
        return res.status(200).json({
            reply:ai_cont
        })
    }
    catch(err){
        console.log(err.message)
    }
}
module.exports = {registration,login,newchat,chatting,upload};