const { RecursiveCharacterTextSplitter } = require(
    "@langchain/textsplitters"
);

class chunkText{
  async chunk(data) {
    console.log("chunking stage.......")
        const splitter = new RecursiveCharacterTextSplitter({
            chunkSize: 1000,
            chunkOverlap: 200,
        });

        const chunks = await splitter.splitDocuments(data);
        const cleanChunks = chunks.map((doc) => {
                const metadata = {};
        
                for (const [key, value] of Object.entries(doc.metadata ?? {})) {
                    if (
                        value === null ||
                        typeof value === "string" ||
                        typeof value === "number" ||
                        typeof value === "boolean"
                    ) {
                        metadata[key] = value;
                    } else if (Array.isArray(value)) {
                        metadata[key] = JSON.stringify(value);
                    } else {
                        metadata[key] = JSON.stringify(value);
                    }
                }
        
                return {
                    ...doc,
                    metadata
                };
            });

            console.log(cleanChunks)

        return cleanChunks;
    }
}
module.exports = {chunkText};
 