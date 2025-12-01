import { readFileSync, writeFileSync, existsSync } from "fs";

/**
 * Lee un archivo JSON y devuelve un array tipado.
 */
export function leerJSON<T>(path: string): T[] {
    if (!existsSync(path)) return [];

    const data = readFileSync(path, "utf-8");

    try {
        return JSON.parse(data) as T[];
    } catch {
        return [];
    }
}

/**
 * Guarda un array de datos en un archivo JSON.
 */
export function guardarJSON<T>(path: string, data: T[]): void {
    writeFileSync(path, JSON.stringify(data, null, 2), "utf-8");
}
