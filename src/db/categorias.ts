/**
 * Tabla `categorias` de la tienda (práctica 35).
 * Crea la tabla si no existe, inserta categorías con `runAsync` y las lee con `getAllAsync`.
 * El nombre es UNIQUE: SQLite rechaza una categoría repetida.
 */
import { obtenerBase } from "./database";

export type Categoria = {
    id: number;
    nombre: string;
};

// La tabla del dossier. Será el lado «1» de la relación 1:N con productos (práctica 36)
export async function prepararTablaCategorias() {
    const db = await obtenerBase();
    await db.execAsync(`
        CREATE TABLE IF NOT EXISTS categorias (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            nombre TEXT NOT NULL UNIQUE
        );
    `);
}

// Devuelve el id nuevo. Si el nombre ya existe, runAsync lanza un error (UNIQUE constraint failed)
export async function insertarCategoria(nombre: string): Promise<number> {
    const db = await obtenerBase();
    const resultado = await db.runAsync("INSERT INTO categorias (nombre) VALUES (?)", nombre);
    return resultado.lastInsertRowId;
}

// Todas las categorías en orden alfabético, sin mirar mayúsculas
export async function obtenerCategorias(): Promise<Categoria[]> {
    const db = await obtenerBase();
    return db.getAllAsync<Categoria>("SELECT id, nombre FROM categorias ORDER BY nombre COLLATE NOCASE");
}
