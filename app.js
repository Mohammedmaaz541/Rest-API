const express = require('express')
const products=require("./routes/products");
const testing=require("./routes/products")

const app = express()

app.get('/', (req, res) => {
  res.send('Hello World')
});

app.use("/api/products",products);
app.use("/api/testing",testing);

app.listen(3000, () => {
  console.log("Server is running on http://localhost:3000")
})