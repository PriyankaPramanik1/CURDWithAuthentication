require('dotenv').config();
const express=require('express');
const DbConnection=require('./app/config/dbCon')


const app=express();

DbConnection();

//get data form body

app.use(express.json());
app.use(express.urlencoded({ extended: true }));



const authRoute=require("./app/router/AuthRouter");
app.use("/",authRoute);
const productRoute=require("./app/router/productRouter");
app.use(productRoute);


const PORT=5500;
app.listen(PORT,()=>{
    console.log(`server is running on http://localhost:${PORT}`);
})