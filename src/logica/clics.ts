export function fraseDeClics(clics: number): string {
  if (clics === 0) return 'Todavía no has hecho clic';
  if (clics === 1) return 'Has hecho 1 clic';
  return `Has hecho ${clics} clics`;
}
