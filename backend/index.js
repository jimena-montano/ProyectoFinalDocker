const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');

const app = express();
app.use(cors());

const db = mysql.createPool({
    host: process.env.DB_HOST || 'localhost',
    user: 'user',
    password: 'password',
    database: 'cv_db'
});

const maxRetries = 10;
const retryDelayMs = 3000;

function startServer() {
    app.listen(4000, () => console.log('Servidor en puerto 4000'));
}

function checkDatabaseConnection(retry = 1) {
    db.getConnection((err, connection) => {
        if (err) {
            console.error(`Error conectando a la base de datos (intento ${retry}/${maxRetries}):`, err.message);
            if (retry < maxRetries) {
                setTimeout(() => checkDatabaseConnection(retry + 1), retryDelayMs);
            } else {
                console.error('No se pudo conectar a la base de datos. Saliendo.');
                process.exit(1);
            }
            return;
        }
        console.log('Conectado a la base de datos MySQL');
        connection.release();
        startServer();
    });
}

checkDatabaseConnection();

app.get('/cv', (req, res) => {
    db.query('SELECT nombre, apellido, ciudad, foto AS foto_url FROM datos_personales LIMIT 1', (err, personal) => {
        if (err) return res.status(500).json({ error: err.message });
        db.query('SELECT * FROM formacion', (err, estudios) => {
            if (err) return res.status(500).json({ error: err.message });
            res.json({ info: personal[0], estudios });
        });
    });
});

app.listen(4000, () => console.log('Servidor en puerto 4000'));