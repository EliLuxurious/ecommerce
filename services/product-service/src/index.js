const express = require('express');
const app = express();

const products = [
    { id: 1, name: "Laptop", price: 999 },
    { id: 2, name: "Mouse", price: 20 },
    { id: 3, name: "Teclado", price: 50 }
];

app.get('/products', (req, res) => {
    res.json(products);
});

app.listen(3000, () => console.log('Product Service en puerto 3000'));