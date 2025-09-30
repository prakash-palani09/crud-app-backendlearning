const express = require('express');
const mongoose = require('mongoose');
const Product = require('./models/product.model.js');
const productRoute = require("./routes/product.route.js");
const app = express();

//middle ware configurations for insomnia or postman

app.use(express.json());
app.use(express.urlencoded({extended:false}));


//routes

app.use("/api/products", productRoute);


//reference for connection

app.get('/',(req,res)=>{
    res.send('hello from server');
});  


//connect to db and update or retrive datas 

mongoose.connect("mongodb+srv://prakash009:pp%40pp007@backendpractice.dv4nv0o.mongodb.net/Node-api?retryWrites=true&w=majority&appName=backendpractice")
.then(()=>{
    console.log('connected to database');
    app.listen(3000,()=>{
        console.log('server is running on port 3000')
    });
})
.catch(()=>{
    console.log('connection failed');
});
