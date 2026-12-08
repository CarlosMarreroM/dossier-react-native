/**
 * Tabla `personas` (práctica 32, ampliado en la práctica 33).
 * Crea la tabla si no existe, inserta personas con `runAsync` y cuenta cuántas hay guardadas.
 * P33: tipo `Persona` y `obtenerPersonas()`, que devuelve todas las filas con `getAllAsync`.
 */
import { obtenerBase } from "./database";

// Forma de cada fila de la tabla: las mismas columnas que en el CREATE TABLE
export type Persona = {
    id: number;
    nombre: string;
};

// IF NOT EXISTS: si la tabla ya está creada, la sentencia no hace nada (ni error ni tabla repetida)
export async function prepararTablaPersonas() {
    const db = await obtenerBase();
    await db.execAsync(`
        CREATE TABLE IF NOT EXISTS personas (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            nombre TEXT NOT NULL
        );
    `);
}

// Devuelve el id que SQLite ha dado a la fila nueva
export async function insertarPersona(nombre: string): Promise<number> {
    const db = await obtenerBase();
    const resultado = await db.runAsync(
        "INSERT INTO personas (nombre) VALUES (?)", // ? = hueco que rellena SQLite, nunca se concatena el texto
        nombre,
    );
    return resultado.lastInsertRowId;
}

export async function contarPersonas(): Promise<number> {
    const db = await obtenerBase();
    const fila = await db.getFirstAsync<{ total: number }>("SELECT COUNT(*) AS total FROM personas");
    return fila?.total ?? 0; // getFirstAsync devuelve null si no hay fila
}

// Todas las filas, de la más antigua a la más nueva (ids crecientes)
export async function obtenerPersonas(): Promise<Persona[]> {
    const db = await obtenerBase();
    return db.getAllAsync<Persona>("SELECT id, nombre FROM personas ORDER BY id"); // [] si la tabla está vacía
}
