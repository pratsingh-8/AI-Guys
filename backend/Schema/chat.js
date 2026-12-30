const {Schema,model, default: mongoose}= require('mongoose')

const chatschema  = new Schema({
    userid:{
        type:mongoose.Schema.ObjectId,
        ref:"rag",
        required:true
    },
    title:{
        type:String,
        default: "New Chat"
    },
    chats:[],
    createdat:{
        type: Date,
        default: Date.now
    }
})

const mod2 = model('chat',chatschema);
module.exports = {mod2};