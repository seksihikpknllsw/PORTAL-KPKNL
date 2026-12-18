import "server-only";

/** Klien Google Apps Script. Hanya dipanggil dari server; URL & secret tidak pernah sampai ke browser. */
export function isSheetsConfigured() {
  return Boolean(process.env.GAS_WEB_APP_URL && process.env.GAS_SHARED_SECRET);
}

export async function callSheet<T>(payload: Record<string, unknown>): Promise<T> {
  const res = await fetch(process.env.GAS_WEB_APP_URL!, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ ...payload, secret: process.env.GAS_SHARED_SECRET }),
    cache: "no-store", // selalu data terbaru dari spreadsheet
    redirect: "follow", // Apps Script membalas lewat redirect 302
    signal: AbortSignal.timeout(15_000),
  });
  if (!res.ok) throw new Error(`Apps Script HTTP ${res.status}`);
  const json = (await res.json()) as T & { ok: boolean; error?: string };
  if (!json.ok) throw new Error(`Apps Script error: ${json.error ?? "unknown"}`);
  return json;
}
