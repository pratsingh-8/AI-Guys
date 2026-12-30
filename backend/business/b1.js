const Groqai=require("groq-sdk")
const dotenv = require('dotenv')
dotenv.config();
const groq=new Groqai({
    apiKey:process.env.API_KEY
});

class child1{
  async llmcall(hist){
    try{
        const response = await groq.chat.completions.create({
        model: 'openai/gpt-oss-20b',
        messages:hist
        });
        const res = response.choices[0].message.content.replaceAll('**','').replaceAll('|','').replaceAll('####','').replaceAll('-','').trim().replaceAll('###','')
        return res;
    }
    catch(err){
        console.log(err.message)
    }
  }
}


module.exports = {child1}