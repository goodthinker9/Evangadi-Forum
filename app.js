require("dotenv").config()
const express=require('express');
const app=express();
const authMiddleware=require('./middleware/authMiddleware')
const userRoutes=require('./routes/userRoutes')
const questionRoute=require("./routes/questionRoute")
const port=5500;
const cors =require("cors")

app.use(cors());
//db cnnection
const dbConnection=require('./db/dbConfig')

app.use(express.json())

app.use('/api/users',userRoutes)
app.use('/api/questions',authMiddleware,questionRoute)
async function start() {
    try{
        const result = await dbConnection.execute("select 'test'")
        console.log("database connecion stablished")
       await app.listen(port)
        console.log("app listen ")
    }catch(error){
        console.log(error.message)
    }
    
}
start()
