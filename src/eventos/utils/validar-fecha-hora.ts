// src/eventos/utils/validar-fecha-hora.ts
export function esFechaHoraFutura(fecha: string, hora: string): boolean {
  const fechaHora = new Date(`${fecha}T${hora}`);
  return fechaHora >= new Date();
}