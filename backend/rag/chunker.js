const { RecursiveCharacterTextSplitter } = require(
    "@langchain/textsplitters"
);

class chunkText{
  constructor(){
    let id;
  }
  async chunk(data,documentId) {
    console.log("chunking stage.......")
        const splitter = new RecursiveCharacterTextSplitter({
            chunkSize: 800,
            chunkOverlap:120,
        });

        const chunks = await splitter.splitDocuments(data);
        const cleanChunks = chunks.map((doc, index) => {

            const metadata = {};

            for (const [key, value] of Object.entries(doc.metadata ?? {})) {

                if (
                    value === null ||
                    typeof value === "string" ||
                    typeof value === "number" ||
                    typeof value === "boolean"
                ) {
                    metadata[key] = value;

                } else {
                    metadata[key] = JSON.stringify(value);
                }
            }

            return {
                ...doc,

                metadata: {
                    ...metadata,
                    documentId,
                    chunkIndex: index
                }
            };
        });

        // console.log(cleanChunks)
        return cleanChunks
    }
}
module.exports = {chunkText};
 