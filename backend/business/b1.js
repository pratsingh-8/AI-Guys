const Groqai=require("groq-sdk")
const dotenv = require('dotenv')
dotenv.config();
const groq=new Groqai({
    apiKey:process.env.API_KEY
});

class aibot{
  async llmcall(hist){
    let n = hist.length;
    try{
        const response = await groq.chat.completions.create({
        model: 'openai/gpt-oss-20b',
        messages:[
            {
                role: "system",
                content: "You are a helpful AI assistant."
            },
            ...hist,
        ]
        });
        return response.choices[0].message.content
    }
    catch(err){
        console.log(err.message)
    }
  }
}
class child1 extends aibot{
  async ragcall(hist){
    
  }
}

module.exports = {child1}