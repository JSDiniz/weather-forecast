export const getUVColor = (iuv: string) => {
  const level = iuv.toLowerCase();
  if (level.includes("baixo")) return "text-green-500";
  if (level.includes("moderado")) return "text-yellow-500";
  if (level.includes("alto") && !level.includes("muito"))
    return "text-orange-500";
  if (level.includes("muito")) return "text-red-500";
  return "text-gray-500";
};
