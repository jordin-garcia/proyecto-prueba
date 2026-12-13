const DIAS = [
  'domingo',
  'lunes',
  'martes',
  'miércoles',
  'jueves',
  'viernes',
  'sábado',
];

export function diaDeLaSemana(fecha: Date): string {
  return DIAS[fecha.getDay()];
}
