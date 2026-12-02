import { useState } from 'react';

export function Contador() {
  const [clics, setClics] = useState(0);
  return (
    <button type="button" onClick={() => setClics(clics + 1)}>
      Clics: {clics}
    </button>
  );
}
