const express=require('express');
const app=express();
const userRoutes=require('./routes/userRoutes')
const port=5500;

app.use('/api/users',userRoutes)
app.listen(port,(err)=>{
    if(err){
        console.log(err.message)
    }else{
        console.log(`listening on ${port}`)
    }
})