import { Contador } from './componentes/Contador';
import { Pie } from './componentes/Pie';
import { diaDeLaSemana } from './logica/diaDeLaSemana';
import { saludoSegunHora } from './logica/saludo';

const NOMBRE = 'proyecto-prueba';

export function App() {
  return (
    <>
      <main>
        <h1>{NOMBRE}</h1>
        <p>{saludoSegunHora(new Date().getHours())}</p>
        <p>Hoy es {diaDeLaSemana(new Date())}</p>
        <p>Proyecto creado por la factory.</p>
        <Contador />
      </main>
      <Pie fecha={new Date()} />
    </>
  );
}
