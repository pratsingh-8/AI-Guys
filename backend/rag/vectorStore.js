const { Chroma } = require(
    "@langchain/community/vectorstores/chroma"
);
class storeservices{
  constructor(){
    let v1
  }
  async store(chunks,embeddings) {
    console.log("storing stage......")
    
    const vectorStore = await Chroma.fromDocuments(
        chunks,
        embeddings,
        {
          collectionName: "new_collection",
          host: "localhost",
          port: 8000,
          ssl: false
        }
    );
    console.log("Documents stored successfully!");
    return vectorStore;
  }
}

module.exports = {storeservices}