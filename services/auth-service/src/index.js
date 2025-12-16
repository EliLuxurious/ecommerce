const express = require('express');
const app = express();

app.get('/health', (req, res) => res.send('Auth OK'));

app.post('/login', (req, res) => {
    // Simulamos un login exitoso
    res.json({ token: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.fake-token" });
});

app.listen(3000, () => console.log('Auth Service en puerto 3000'));