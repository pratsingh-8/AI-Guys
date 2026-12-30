const {chunkText} = require('../rag/chunker')
const {Pdfload} = require('../rag/Pdfloader')
const {embedservices} = require('../rag/embedding')
const {vectorstore, storeservices} = require('../rag/vectorStore')
let ct = new chunkText()
let pl = new Pdfload();
let ebd = new embedservices();
let vs = new storeservices();
const Ragpipe = async (data,documentId)=>{
    const dt = await pl.load(data);
    const chnk = await ct.chunk(dt,documentId);
    ct.id = documentId;
    const em = await ebd.embedd(chnk);
    vs.v1 = await vs.store(chnk,em);
    // console.log(vs.v1)
}
const Retriever= async (query)=>{
    try{
        if (!vs.v1) {
            throw new Error("Vector store is not initialized. Run Ragpipe first.");
        }
        if(!ct.id){
            throw new Error("Not present something retry again")
        }
        // console.log(ct.id)
        const result = await vs.v1.similaritySearch(query,4,{
            documentId:ct.id
        });

        const context = result.map((doc,ind)=>{
            return `Document ${ind+1} : ${doc.pageContent}`;
        }).join('\n\n');
        return context;

    }
    catch(err){
        return err.message;
    }
}




module.exports = {Ragpipe,Retriever};
