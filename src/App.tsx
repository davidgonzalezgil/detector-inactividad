import { useState, useEffect } from 'react';
import './App.css';

function DetectorInactividad() {
  const [estaActivo, setEstaActivo] = useState<boolean>(true);

  useEffect(() => {
    let temporizador: ReturnType<typeof setTimeout>;

    const reiniciarTemporizador = () => {
      setEstaActivo(true);
      clearTimeout(temporizador);

      temporizador = setTimeout(() => {
        setEstaActivo(false);
      }, 5000);
    };

    reiniciarTemporizador();
    window.addEventListener('mousemove', reiniciarTemporizador);

    return () => {
      window.removeEventListener('mousemove', reiniciarTemporizador);
      clearTimeout(temporizador);
    };
  }, []);

  const claseEstado = estaActivo ? 'activo' : 'inactivo';

  return (
    <div className={`tarjeta-detector ${claseEstado}`}>
      <h2 className={`estado-badge ${claseEstado}`}>
        <span className="punto-indicador"></span>
        {estaActivo ? 'Usuario activo' : 'Usuario inactivo'}
      </h2>
      <p className="instruccion">
        Deja el ratón quieto durante 5 segundos para probarlo.
      </p>
    </div>
  );
}

export default function App() {
  const [mostrarDetector, setMostrarDetector] = useState<boolean>(true);

  return (
    <main className="contenedor-app">
      <h1 className="titulo-principal">Detector de inactividad</h1>

      <button
        className="boton-toggle"
        onClick={() => setMostrarDetector(!mostrarDetector)}
      >
        {mostrarDetector ? 'Desmontar detector' : 'Montar detector'}
      </button>

      {mostrarDetector && <DetectorInactividad />}
    </main>
  );
}