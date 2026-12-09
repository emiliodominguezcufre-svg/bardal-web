// Limitación de peticiones sencilla en memoria (por instancia del servidor).
// Suficiente para frenar envíos repetidos; para algo más robusto, usar un almacén compartido.

const VENTANA_MS = 10 * 60 * 1000; // 10 minutos
const MAX_PETICIONES = 5;

const registro = new Map<string, number[]>();

export function permitir(clave: string, ahora = Date.now()): boolean {
  const recientes = (registro.get(clave) ?? []).filter((t) => ahora - t < VENTANA_MS);
  if (recientes.length >= MAX_PETICIONES) {
    registro.set(clave, recientes);
    return false;
  }
  recientes.push(ahora);
  registro.set(clave, recientes);
  if (registro.size > 5000) {
    for (const [k, v] of registro) {
      if (v.every((t) => ahora - t >= VENTANA_MS)) registro.delete(k);
    }
  }
  return true;
}
