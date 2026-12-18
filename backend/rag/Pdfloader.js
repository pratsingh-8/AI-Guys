const { WebPDFLoader } = require("@langchain/community/document_loaders/web/pdf");
class Pdfload{
    async load(blob) {
        console.log("loader stage.......")
        const loader = new WebPDFLoader(blob);

        const data = await loader.load();

        return data;
    }
}

module.exports = {Pdfload}