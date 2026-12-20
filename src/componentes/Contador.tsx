import { useState } from 'react';
import { fraseDeClics } from '../logica/clics';

export function Contador() {
  const [clics, setClics] = useState(0);
  return (
    <>
      <button type="button" onClick={() => setClics(clics + 1)}>
        Clics: {clics}
      </button>
      <button type="button" disabled={clics === 0} onClick={() => setClics(0)}>
        Volver a 0
      </button>
      <p>{fraseDeClics(clics)}</p>
    </>
  );
}
