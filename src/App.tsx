import { Contador } from './componentes/Contador';

const NOMBRE = 'proyecto-prueba';

export function App() {
  return (
    <main>
      <h1>{NOMBRE}</h1>
      <p>Proyecto creado por la factory.</p>
      <Contador />
    </main>
  );
}
