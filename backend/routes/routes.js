const express=require('express')
const route=express.Router()
const multer = require('multer')
const {midd1} = require('../middleware/c1')
// const {chat,upload} = require('../controller/aicont');
const {registration,login,newchat,chatting,upload} = require('../controller/Auth')
const uploader = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 10 * 1024 * 1024 }, // 10MB
});
route.post('/reg',registration);
route.post('/log',login)
// route.post('/cha',chat);
route.post('/upload',uploader.single('file'),upload)
route.post('/newchat',midd1,newchat);
route.post('/test/:id',midd1,chatting);
module.exports=route;
