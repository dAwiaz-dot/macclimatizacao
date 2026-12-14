import "server-only";

// Limitador simples em memória (por instância do servidor). Suficiente para
// conter spam e força bruta básicos; para tráfego alto, trocar por Redis/KV.
const buckets = new Map<string, { count: number; reset: number }>();

export function rateLimit(key: string, limit: number, windowMs: number): boolean {
  const now = Date.now();
  const bucket = buckets.get(key);
  if (!bucket || bucket.reset < now) {
    buckets.set(key, { count: 1, reset: now + windowMs });
    if (buckets.size > 5000) {
      buckets.forEach((value, k) => {
        if (value.reset < now) buckets.delete(k);
      });
    }
    return true;
  }
  bucket.count += 1;
  return bucket.count <= limit;
}
