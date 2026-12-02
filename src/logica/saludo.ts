export function saludoSegunHora(hora: number): string {
  if (hora >= 6 && hora < 12) return 'Buenos días';
  if (hora >= 12 && hora < 20) return 'Buenas tardes';
  return 'Buenas noches';
}

