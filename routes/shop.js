var express = require('express');
var router = express.Router();

router.get('/', function(req, res, next) {
    res.render('shop', { title: 'ჩვენი პროდუქტები', products });
    const products = [
        { id: 1, name: 'Apple MacBook Pro', price: 2500, category: 'Laptop', inStock: true },
        { id: 2, name: 'Samsung Galaxy S23', price: 900, category: 'Smartphone', inStock: false },
        { id: 3, name: 'Sony PlayStation 5', price: 500, category: 'Console', inStock: true },
        { id: 4, name: 'Logitech MX Master 3', price: 100, category: 'Accessory', inStock: false },
        { id: 5, name: 'Dell UltraSharp Monitor', price: 600, category: 'Monitor', inStock: true }
    ];
});

module.exports = router;
