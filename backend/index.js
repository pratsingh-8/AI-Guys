const express = require('express');
const cors=require('cors')
const dotenv=require('dotenv')
const app = express();
const routecall=require('./routes/routes')
const {connection} = require('./database/dbconnection') 
dotenv.config();
const port = process.env.PORT || 1000;
app.use(cors())
app.use(express.json());
connection(process.env.uri)

app.use((req, res, next) => {
  console.log(req.method, req.url);
  next();
});
app.use('/api',routecall);


app.listen(port, () => {
    console.log(`port ${port} bhi chalu hai ji`);
});