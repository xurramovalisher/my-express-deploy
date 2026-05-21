const express = require('express');
const pjson = require('./package.json');
const app = express();

const PORT = process.env.PORT || 3000;
const NODE_ENV = process.env.NODE_ENV || 'development';

app.get('/', (req, res) => {
    res.send(`<h1>Xush kelibsiz!</h1><p>Hozirgi muhit: <b>${NODE_ENV}</b></p><p>Versiya: v${pjson.version}</p>`);
});

app.get('/health', (req, res) => {
    res.json({
        status: 'ok',
        version: pjson.version,
        environment: NODE_ENV,
        timestamp: new Date()
    });
});

app.listen(PORT, () => {
    console.log(`Server ${PORT}-portda va ${NODE_ENV} muhitida ishga tushdi.`);
});
