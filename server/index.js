const express = require('express');
const cors = require('cors');
const db = require('./db');
 
const app = express();
 
app.use(cors());
app.use(express.json());
 
//get - obtener, post - crear, put - actualizar, delete - eliminar
//ruta para obtener todo los empleados
 
app.get('/empleados', (req, res) => {
    const sql = 'SELECT * FROM empleados';
 
    db.query(sql, (err, results) => {
        if (err) {
            return res
                .status(500)
                .json({ error: 'error al obtener los datos de empleados' })
        }
        return res.json(results);
    });
});
 
//ruta crear un empleado
app.post('/empleados', (req, res) => {
    const { nombre, edad, pais, cargo, anios } = req.body;
 
    const sql = 'INSERT INTO empleados (nombre, edad, pais, cargo, anios) VALUES (?, ?, ?, ?, ?)';
    const valores = [nombre, edad, pais, cargo, anios];
 
    db.query(sql, valores, (err, result) => {
        if (err) {
            console.error('Error MySQL al guardar:', err.message);
            return res
                .status(500)
                .json({ error: 'Error al guardar empleado', detalle: err.message })
        }
        return res.json({
            message: 'Empleado guardado correctamente',
            id: result.insertId,
            nombre,
            edad,
            pais,
            cargo,
            anios,
        });
    });
});
 
app.put('/empleados/:id', (req, res) => {
    const id = req.params.id;
    const { nombre, edad, pais, cargo, anios } = req.body;
 
    const sql = 'UPDATE empleados SET nombre = ?, edad = ?, pais = ?, cargo = ?, anios = ? WHERE id = ?';
    const valores = [nombre, edad, pais, cargo, anios, id];
 
    db.query(sql, valores, (err, result) => {
        if (err) {
            console.error('Error MySQL al actualizar:', err.message);
            return res
                .status(500)
                .json({ error: 'Error al actualizar empleado', detalle: err.message });
        }
        if (result.affectedRows === 0) {
            return res
                .status(404)
                .json({ error: 'No se encontró el empleado con ese id' });
        }
        return res.json({ message: 'Empleado actualizado correctamente' });
    });
});
 
//ruta para eliminar
app.delete('/empleados/:id', (req, res) => {
    const { id } = req.params;
 
    const sql = 'DELETE FROM empleados WHERE id = ?';
 
    db.query(sql, [id], (err) => {
        if (err) {
            return res
                .status(500)
                .json({ error: 'error al eliminar los datos de empleados' })
        }
        return res.json({ message: 'Empleado eliminado correctamente ' });
    });
});
 
app.listen(3001, () => {
    console.log('servidor del backend corriendo en el puerto 3001');
});
 