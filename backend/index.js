const express=require('express');
const mongoose=require('mongoose');
const cors= require('cors');
require('dotenv').config();
const authRoutes=require('./routes/auth');
const planRoutes = require('./routes/plan');
const chatRoutes = require('./routes/chat');

const app=express();

app.use(express.json());
app.use(cors());
app.use('/api/auth', authRoutes);
app.use('/api/plan', planRoutes);
app.use("/api/chat", chatRoutes);

mongoose.connect(process.env.MONGO_URI)
.then(()=>console.log("MongoDB Connected"))
.catch(err=>console.log(err));

app.listen(process.env.PORT,process.env.HOST, ()=>{
    console.log(`Server running at http://${process.env.HOST}:${process.env.PORT}`);
})