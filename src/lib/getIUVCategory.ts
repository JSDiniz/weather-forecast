export function getIUVCategory(iuv: number): string {
  if (iuv <= 2) return "Baixo";
  if (iuv <= 5) return "Moderado";
  if (iuv <= 7) return "Alto";
  if (iuv <= 10) return "Muito Alto";
  return "Extremo";
}
