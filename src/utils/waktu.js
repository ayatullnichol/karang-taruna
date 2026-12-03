// "2026-11-15" -> "2 minggu lalu"
export const lalu = (iso) => {
  const hari = Math.round((new Date(iso) - new Date()) / 864e5);
  const f = new Intl.RelativeTimeFormat("id", { numeric: "auto" });
  if (Math.abs(hari) < 7) return f.format(hari, "day");
  if (Math.abs(hari) < 30) return f.format(Math.round(hari / 7), "week");
  return f.format(Math.round(hari / 30), "month");
};
