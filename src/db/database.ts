/**
 * Conexión con la base de datos SQLite del dossier (práctica 32).
 * Abre `dossier.db` una sola vez y devuelve siempre la misma conexión a quien la pida.
 * La usan las tablas de personas, tienda y propietarios/casas.
 */
import * as SQLite from "expo-sqlite";

const NOMBRE_BASE = "dossier.db"; // archivo que se crea en el dispositivo la primera vez

let conexion: Promise<SQLite.SQLiteDatabase> | null = null; // null hasta que alguien pida la base

async function abrirBase() {
    const db = await SQLite.openDatabaseAsync(NOMBRE_BASE); // si el archivo no existe, lo crea
    await db.execAsync("PRAGMA foreign_keys = ON;"); // activa las claves externas (hacen falta desde la práctica 35)
    return db;
}

// Se guarda la PROMESA, no la base: si dos pantallas la piden a la vez, las dos esperan a la misma apertura
export function obtenerBase() {
    if (conexion === null) {
        conexion = abrirBase();
    }
    return conexion;
}
