import { useState, useEffect } from 'react';

export function DetectorInactividad() {
  const [estaActivo, setEstaActivo] = useState<boolean>(true);

  useEffect(() => {
    // En TypeScript tipamos el temporizador con ReturnType<typeof setTimeout>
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

  return (
    <div style={{ textAlign: 'center', marginTop: '50px', fontFamily: 'sans-serif' }}>
      <h2 style={{ color: estaActivo ? 'green' : 'red', fontSize: '2rem' }}>
        {estaActivo ? 'Usuario activo' : 'Usuario inactivo'}
      </h2>
      <p style={{ color: '#666' }}>
        Deja el ratón quieto durante 5 segundos para probarlo.
      </p>
    </div>
  );
}