const express=require('express')
const route=express.Router()
const multer = require('multer')
const {midd1} = require('../middleware/c1')
// const {chat,upload} = require('../controller/aicont');
const {registration,login,newchat,chatting,upload,retriver,chathist, chatretrieve} = require('../controller/Auth')
const uploader = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 10 * 1024 * 1024 }, // 10MB
});
route.post('/reg',registration);
route.post('/log',login)
// route.post('/cha',chat);
route.put('/upload',uploader.single('file'),upload)
route.post('/newchat',midd1,newchat);
route.post('/test/:id',midd1,chatting);
route.post('/rag/:id',midd1,retriver)
route.get('/chathist',midd1,chathist);
route.get('/chathist/:id',chatretrieve)
module.exports=route;
