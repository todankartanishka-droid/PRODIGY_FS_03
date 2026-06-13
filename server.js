const express = require("express");
const path = require("path");

const app = express();
const PORT = 5000;

app.use(express.json());
app.use(express.static(__dirname));

let cart = [];

app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "index.html"));
});

app.get("/cart-page", (req, res) => {
  res.sendFile(path.join(__dirname, "cart.html"));
});

app.get("/support.html", (req, res) => {
  res.sendFile(path.join(__dirname, "support.html"));
});

app.get("/tracking.html", (req, res) => {
  res.sendFile(path.join(__dirname, "tracking.html"));
});

app.post("/add-to-cart", (req, res) => {
  cart.push(req.body);

  res.json({
    message: "Product added to cart"
  });
});

app.get("/cart", (req, res) => {
  res.json(cart);
});

app.delete("/remove-from-cart/:index", (req, res) => {
  cart.splice(req.params.index, 1);

  res.json({
    message: "Product removed"
  });
});

app.delete("/clear-cart", (req,res)=>{

  cart = [];

  res.json({
    message:"Cart cleared"
  });

});

app.get("/checkout.html", (req, res) => {
  res.sendFile(path.join(__dirname, "checkout.html"));
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});