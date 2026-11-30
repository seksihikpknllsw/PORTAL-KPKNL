export const rupiah = (n: number) => `Rp ${n.toLocaleString("id-ID")}`;

export const formatDeadline = (iso: string) =>
  new Intl.DateTimeFormat("id-ID", {
    day: "numeric", month: "short", year: "numeric",
    hour: "2-digit", minute: "2-digit", timeZone: "Asia/Jakarta",
  }).format(new Date(iso)) + " WIB";
