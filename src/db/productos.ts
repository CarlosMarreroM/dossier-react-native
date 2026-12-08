/**
 * Tabla `productos` de la tienda (práctica 34).
 * Crea la tabla si no existe e inserta productos con `runAsync` y parámetros.
 */
import { obtenerBase } from "./database";

// Lo que llega del formulario ya validado; sin id, porque lo pone SQLite
export type NuevoProducto = {
    nombre: string;
    precio: number;
    stock: number;
    descontinuado: boolean;
};

// La tabla del dossier: REAL para decimales, INTEGER para enteros y para el booleano (0 o 1)
export async function prepararTablaProductos() {
    const db = await obtenerBase();
    await db.execAsync(`
        CREATE TABLE IF NOT EXISTS productos (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            nombre TEXT NOT NULL,
            precio REAL NOT NULL,
            stock INTEGER NOT NULL DEFAULT 0,
            descontinuado INTEGER NOT NULL DEFAULT 0
        );
    `);
}

// Devuelve el id que SQLite ha dado al producto nuevo
export async function insertarProducto(producto: NuevoProducto): Promise<number> {
    const db = await obtenerBase();
    const resultado = await db.runAsync(
        "INSERT INTO productos (nombre, precio, stock, descontinuado) VALUES (?, ?, ?, ?)",
        producto.nombre, // cada ? se rellena, en orden, con uno de estos valores
        producto.precio,
        producto.stock,
        producto.descontinuado ? 1 : 0, // SQLite no tiene booleanos: true → 1, false → 0
    );
    return resultado.lastInsertRowId;
}
