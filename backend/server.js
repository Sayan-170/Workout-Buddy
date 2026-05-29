const express = require('express')
const dotenv =require('dotenv')
const workout=require('./routes/workout')
const mongoose=require('mongoose')

dotenv.config()

const app= express();
// middle ware
app.use(express.json());
app.use('/api/workouts/',workout)

// mongodb connect
mongoose.connect(process.env.url)
.then(()=>{
    app.listen(port,()=>{
    console.log(`Server is running on http://localhost:${port}`);
    
})
})
.catch((e)=>{
    console.log(e);
    
})

// middleware
app.use((req,res,next)=>{
    console.log(req.path,req.method);
    next('/api/workouts/',workout)
})

const port = process.env.port;
app.get('/',(req,res)=>{
    res.status(200).send('Hello World!!');
})





