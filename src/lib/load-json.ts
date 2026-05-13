/** Tarayıcıda /data/*.json önbelleği (aynı oturumda tek fetch). */
const cache = new Map<string, Promise<unknown>>();

export async function loadPublicJson<T>(relativePath: string): Promise<T> {
  const key = relativePath.startsWith('/') ? relativePath : `/${relativePath}`;
  let p = cache.get(key);
  if (!p) {
    p = fetch(key, { cache: 'no-store' }).then(async (r) => {
      if (!r.ok) throw new Error(`${key} yüklenemedi: ${r.status}`);
      return r.json() as Promise<T>;
    });
    cache.set(key, p);
  }
  return p as Promise<T>;
}
