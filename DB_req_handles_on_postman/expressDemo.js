const express = require('express')
const dotenv = require('dotenv').config()
const app = express()

app.use(express.json())// this parsed the http request body and converted it into js objects 

app.get ('/' ,(req,res) =>{
    res.send(" Hello from Express.js")
})
app.get('/greet',(req,res) => {
    res.send(" Good Morning .... Have a Good Day")

})

let products= [];

app.post('/product', (req, res) => {
    const { id, title, price } = req.body;
    console.log("New Product Received");
    const newProduct = { id, title, price };
    products.push(newProduct);
    console.log(products); // <-- See exactly what got pushed!
    res.send('Product Saved');
});

products.push({ id: 1, title: 'iPhone 18', price: 150000 });

app.get('/product',(req,res) =>{
    res.json(products)
})
app.listen(process.env.LOCALHOST_PORT,() => {
   
        console.log(`server started at port ${process.env.LOCALHOST_PORT}`)

})

