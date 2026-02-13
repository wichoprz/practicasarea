const express = require('express');
const cors = require('cors');

const app = express();

app.use(cors());
app.use(express.json()); // ✅ reemplaza body-parser

const PORT = process.env.PORT || 3000;

// ----------------------
// RUTAS PARA AREAS
// ----------------------
app.post('/area/cuadrado', (req, res) => {
    const { lado } = req.body;

    if (lado === undefined) {
        return res.status(400).json({ error: 'Falta el lado' });
    }

    const area = lado * lado;
    res.json({ area });
});

app.post('/area/circulo', (req, res) => {
    const { radio } = req.body;

    if (radio === undefined) {
        return res.status(400).json({ error: 'Falta el radio' });
    }

    const area = Math.PI * radio * radio;
    res.json({ area });
});

app.post('/area/triangulo', (req, res) => {
    const { base, altura } = req.body;

    if (base === undefined || altura === undefined) {
        return res.status(400).json({ error: 'Falta base o altura' });
    }

    const area = (base * altura) / 2;
    res.json({ area });
});

// ----------------------
// RUTAS PARA PERIMETROS
// ----------------------
app.post('/perimetro/cuadrado', (req, res) => {
    const { lado } = req.body;

    if (lado === undefined) {
        return res.status(400).json({ error: 'Falta el lado' });
    }

    const perimetro = 4 * lado;
    res.json({ perimetro });
});

app.post('/perimetro/circulo', (req, res) => {
    const { radio } = req.body;

    if (radio === undefined) {
        return res.status(400).json({ error: 'Falta el radio' });
    }

    const perimetro = 2 * Math.PI * radio;
    res.json({ perimetro });
});

app.post('/perimetro/rectangulo', (req, res) => {
    const { base, altura } = req.body;

    if (base === undefined || altura === undefined) {
        return res.status(400).json({ error: 'Falta base o altura' });
    }

    const perimetro = 2 * (base + altura);
    res.json({ perimetro });
});

app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
});

