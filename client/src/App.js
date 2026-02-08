import { useState, useEffect } from 'react';
import './App.css';

function App() {
  const [nombre, setNombre] = useState("");
  const [edad, setEdad] = useState(0);
  const [pais, setPais] = useState("");
  const [cargo, setcargo] = useState("");
  const [anios, setAnios] = useState(0);

  const [registros, setRegistros] = useState([]);
  const [editIndex, setEditIndex] = useState(null);

  // Función para cargar empleados (corregido el puerto)
  const cargarEmpleados = async () => {
    try {
      const response = await fetch('http://localhost:3001/empleados');
      const data = await response.json();
      if (Array.isArray(data)) {
        setRegistros(data);
      }
    } catch (error) {
      console.error('Error al cargar los empleados');
    }
  };

  useEffect(() => {
    cargarEmpleados();
  }, []);

  const registrarDatos = async (e) => {
    e.preventDefault();

    if (editIndex !== null) {
      // LÓGICA DE ACTUALIZAR (PUT)
      try {
        const empleado = registros[editIndex];
        if (!empleado || !empleado.id) {
          alert('Error: no se pudo identificar el empleado a actualizar');
          return;
        }
        const response = await fetch(`http://localhost:3001/empleados/${empleado.id}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            nombre,
            edad: Number(edad),
            pais,
            cargo,
            anios: Number(anios)
          })
        });

        if (response.ok) {
          alert('Empleado actualizado correctamente');
          setEditIndex(null);
          await cargarEmpleados(); // Refrescamos de la BD antes de limpiar
        } else {
          const data = await response.json().catch(() => ({}));
          alert('Error: ' + (data.detalle || data.error || 'No se pudo actualizar'));
        }
      } catch (error) {
        alert('Error de conexión al actualizar: ' + error.message);
      }
      limpiarFormulario();
      return;
    }

    // LÓGICA DE REGISTRAR (POST)
      try {
        const response = await fetch('http://localhost:3001/empleados', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            nombre: nombre,
            edad: Number(edad), // Asegura que sea número
            pais: pais,
            cargo: cargo,
            anios: Number(anios) // Asegura que sea número
          })    
        });

        if (response.ok) {
          alert('Empleado guardado correctamente');
          cargarEmpleados(); // Refrescamos de la BD
        } else {
          const data = await response.json().catch(() => ({}));
          const mensaje = data.detalle || data.error || 'Error al guardar el empleado';
          alert('Error: ' + mensaje);
        }
      } catch (error) {
        alert('Error de conexión. ¿Está el servidor en http://localhost:3001? ' + error.message);
      }

    limpiarFormulario();
  };

  const eliminarRegistro = async (idx) => {
    if (!window.confirm("¿Deseas eliminar este registro?")) return;
    const empleado = registros[idx];
    try {
      const response = await fetch(`http://localhost:3001/empleados/${empleado.id}`, {
        method: 'DELETE',
      });
      if (response.ok) {
        alert('Empleado eliminado correctamente');
        cargarEmpleados();
      }
    } catch (error) {
      alert('Error de conexión al eliminar');
    }
  };

  const prepararEdicion = (idx) => {
    const emp = registros[idx];
    setNombre(emp.nombre);
    setEdad(emp.edad);
    setPais(emp.pais);
    setcargo(emp.cargo);
    setAnios(emp.anios);
    setEditIndex(idx);
  };

  const limpiarFormulario = () => {
    setNombre("");
    setEdad(0);
    setPais("");
    setcargo("");
    setAnios(0);
    setEditIndex(null);
  };

  return (
    <div className="container">
      <div className="card">
        <div className="card-header">
          <h2>{editIndex !== null ? "📝 Editar Colaborador" : "👥 Registro de Empleados"}</h2>
        </div>
        
        <form onSubmit={registrarDatos} className="form-content">
          <div className="input-group">
            <label>Nombre Completo</label>
            <input type="text" value={nombre} onChange={(e) => setNombre(e.target.value)} placeholder="Ej. Juan Pérez" required />
          </div>
  
          <div className="input-row">
            <div className="input-group">
              <label>Edad</label>
              <input type="number" value={edad} onChange={(e) => setEdad(e.target.value)} required />
            </div>
            <div className="input-group">
              <label>País</label>
              <input type="text" value={pais} onChange={(e) => setPais(e.target.value)} placeholder="Ej. Colombia" required />
            </div>
          </div>
  
          <div className="input-row">
            <div className="input-group">
              <label>Cargo</label>
              <input type="text" value={cargo} onChange={(e) => setcargo(e.target.value)} placeholder="Ej. Desarrollador" required />
            </div>
            <div className="input-group">
              <label>Años de Experiencia</label>
              <input type="number" value={anios} onChange={(e) => setAnios(e.target.value)} required />
            </div>
          </div>
  
          <div className="footer-btns">
            {editIndex !== null ? (
              <>
                <button type="submit" className="btn btn-update">Actualizar Datos</button>
                <button type="button" className="btn btn-cancel" onClick={limpiarFormulario}>Cancelar</button>
              </>
            ) : (
              <button type="submit" className="btn btn-register">Registrar Empleado</button>
            )}
          </div>
        </form>
      </div>
  
      <div className="list-container">
        <table className="styled-table">
          <thead>
            <tr>
              <th>Nombre</th>
              <th>Edad</th>
              <th>País</th>
              <th>Cargo</th>
              <th>Años</th>
              <th style={{ textAlign: 'center' }}>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {registros.length > 0 ? (
              registros.map((val, key) => (
                <tr key={val.id || key}>
                  <td><strong>{val.nombre}</strong></td>
                  <td>{val.edad}</td>
                  <td>{val.pais}</td>
                  <td><span className="badge">{val.cargo}</span></td>
                  <td>{val.anios}</td>
                  <td className="actions">
                    <button className="btn-table edit" onClick={() => prepararEdicion(key)} title="Editar">✏️</button>
                    <button className="btn-table delete" onClick={() => eliminarRegistro(key)} title="Eliminar">🗑️</button>
                  </td>
                </tr>
              ))
            ) : (
              <tr><td colSpan="6" className="empty-row">No hay empleados registrados aún.</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default App;