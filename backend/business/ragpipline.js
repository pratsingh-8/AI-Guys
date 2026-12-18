const {chunkText} = require('../rag/chunker')
const {Pdfload} = require('../rag/Pdfloader')
const {embedservices} = require('../rag/embedding')
const {vectorstore} = require('../rag/vectorStore')
let ct = new chunkText()
let pl = new Pdfload();
let ebd = new embedservices();
let vs = new vectorstore();
const Ragpipe = async (data)=>{
    const dt = await pl.load(data);
    const chnk = await ct.chunk(dt);
    const em = await ebd.embedd(chnk);
    const ans = await vs.store(chnk,em);

}

module.exports = {Ragpipe};
