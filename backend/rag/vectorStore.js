const { Chroma } = require(
    "@langchain/community/vectorstores/chroma"
);
class vectorstore{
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
    const result = await vectorStore.similaritySearch(
      "What do you know about me?",
      3
    );
    // for (const doc of result) {
    //   console.log(doc)
    // }

  }
}

module.exports = {vectorstore}