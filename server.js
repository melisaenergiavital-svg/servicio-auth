// Importamos la librería express
const express = require('express');

// Creamos la aplicación
const app = express();

// Middleware para poder recibir datos en formato JSON
app.use(express.json());

// Base de datos simulada (arreglo en memoria)
let usuarios = [];

/* ================================
   SERVICIO DE REGISTRO
================================ */
app.post('/registro', (req, res) => {

    // Obtenemos usuario y contraseña del body
    const { usuario, password } = req.body;

    // Validamos que no estén vacíos
    if (!usuario || !password) {
        return res.status(400).json({
            mensaje: "Usuario y contraseña son obligatorios"
        });
    }

    // Guardamos el usuario en la base de datos simulada
    usuarios.push({ usuario, password });

    res.json({
        mensaje: "Registro exitoso"
    });
});

/* ================================
   SERVICIO DE LOGIN
================================ */
app.post('/login', (req, res) => {

    const { usuario, password } = req.body;

    // Buscamos el usuario en el arreglo
    const usuarioEncontrado = usuarios.find(
        u => u.usuario === usuario && u.password === password
    );

    if (usuarioEncontrado) {
        res.json({
            mensaje: "Autenticación satisfactoria"
        });
    } else {
        res.status(401).json({
            mensaje: "Error en la autenticación"
        });
    }
});

// Definimos el puerto del servidor
const PORT = 3000;

// Iniciamos el servidor
app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
});