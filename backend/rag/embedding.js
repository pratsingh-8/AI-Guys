const { HuggingFaceTransformersEmbeddings } = require(
    "@langchain/community/embeddings/huggingface_transformers"
);

class embedservices{
  async embedd(cleanChunks) {
    console.log("embedding stage......")
    const embeddings = new HuggingFaceTransformersEmbeddings({
        model: "Xenova/all-MiniLM-L6-v2",
    });
    return embeddings;
    }
}


module.exports = {embedservices}; 