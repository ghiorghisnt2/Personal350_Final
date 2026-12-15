const express = require('express');
const app = express();
const port = process.env.PORT || 3000;

app.use(express.json());
app.use(function (req, res, next) {
    console.log(req.method, req.url);
    next();
});
app.use(express.static('public'));

let items = [
    {id: 1, name: 'Sample User', email: 'sample@example.com'},
    {id: 2, name: 'Alex', email: 'alex@example.com'}
];

// API routes
app.get('/api/items', function (req, res) {
    res.json(items);
});

app.post('/api/items', function (req, res) {
    if (!req.body.name || !req.body.email) {
        return res.status(400).json({error: 'Name and email are required'});
    }
    const item = {id: items.length + 1, name: req.body.name, email: req.body.email};
    items.push(item);
    res.status(201).json(item);
});

app.get('/api/title', function (req, res) {
    res.json({title: process.env.DASHBOARD_TITLE || 'Users from API'});
});

app.listen(port, function () {
    console.log('Server running on port ' + port);
});
