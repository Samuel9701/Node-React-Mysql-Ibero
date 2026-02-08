const mysql = require('mysql2')
require('dotenv').config()


const connection = mysql.createConnection({

    host     : process.env.DB_HOST,
    user     : process.env.DB_USER,
    password : process.env.DB_PASSWORD,
    database : process.env.DB_NAME,
});


connection.connect((err) => {
    if (err) {
        console.log('Error al conectar con BD', err);
        return;
    }
    console.log('Conectado exitosamente a MySQL');

    // Crear la tabla empleados si no existe
    const createTable = `
        CREATE TABLE IF NOT EXISTS empleados (
            id INT AUTO_INCREMENT PRIMARY KEY,
            nombre VARCHAR(100) NOT NULL,
            edad INT NOT NULL,
            pais VARCHAR(100) NOT NULL,
            cargo VARCHAR(100) NOT NULL,
            anios INT NOT NULL
        )
    `;
    connection.query(createTable, (errTable) => {
        if (errTable) {
            console.log('Error al crear tabla:', errTable.message);
        } else {
            console.log('Tabla empleados lista.');
        }
    });
});

module.exports = connection;