const express=require('express');
const app=express();
const userRoutes=require('./routes/userRoutes')
const port=5500;

//db cnnection
const dbConnection=require('./db/dbConfig')

async function start() {
    try{
        const result = await dbConnection.execute("select 'test'")
        await app.listen(port)
        console.log("database connecion stablished")
    }catch(error){
        console.log(error.message)
    }
    
}
start()



app.use('/api/users',userRoutes)
