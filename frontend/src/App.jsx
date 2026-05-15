import { useEffect, useState } from 'react';
import axios from 'axios';
import './App.css';

function App() {
  const [cv, setCv] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios.get('http://localhost:4000/cv')
      .then(res => {
        setCv(res.data);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  if (loading) return <div className="loading">Cargando CV...</div>;
  if (!cv) return <div className="error">Error al cargar el CV</div>;

  return (
    <div className="cv-container">
      {/* Encabezado con foto y datos personales */}
      <div className="cv-header">
        <div className="cv-photo">
          <img src={cv.info.foto_url} alt="Foto de perfil" />
        </div>
        <div className="cv-personal-info">
          <h1 className="cv-name">{cv.info.nombre} {cv.info.apellido}</h1>
          <p className="cv-city">📍 {cv.info.ciudad}</p>
        </div>
      </div>

      {/* Sección de Formación */}
      <section className="cv-section">
        <h2 className="cv-section-title">Formación Académica</h2>
        <table className="cv-table">
          <thead>
            <tr>
              <th>Título</th>
              <th>Institución</th>
              <th>Año</th>
            </tr>
          </thead>
          <tbody>
            {cv.estudios.map(e => (
              <tr key={e.id}>
                <td>{e.titulo}</td>
                <td>{e.institucion}</td>
                <td>{e.anio}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </div>
  );
}

export default App;