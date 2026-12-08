/**
 * Tabla `productos` de la tienda (práctica 34).
 * Crea la tabla si no existe, inserta productos con `runAsync` y parámetros,
 * y los busca con un `SELECT` parametrizado que solo lleva los filtros que se usan.
 */
import { obtenerBase } from "./database";

// Una fila tal como sale de la base: con id, y descontinuado como número (0 o 1), no como booleano
export type Producto = {
    id: number;
    nombre: string;
    precio: number;
    stock: number;
    descontinuado: number;
};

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

// Filtros de la búsqueda; null (o texto vacío) = ese filtro no se aplica
export type FiltrosProductos = {
    texto: string;
    precioMin: number | null;
    precioMax: number | null;
    ordenarPorNombre: boolean;
};

export async function buscarProductos(filtros: FiltrosProductos): Promise<Producto[]> {
    const condiciones: string[] = []; // trozos del WHERE, cada uno con su ?
    const parametros: (string | number)[] = []; // valor de cada ?, en el mismo orden

    if (filtros.texto !== "") {
        condiciones.push("nombre LIKE ?");
        parametros.push(`%${filtros.texto}%`); // % = «cualquier cosa»: el nombre CONTIENE el texto
    }
    if (filtros.precioMin !== null) {
        condiciones.push("precio >= ?");
        parametros.push(filtros.precioMin);
    }
    if (filtros.precioMax !== null) {
        condiciones.push("precio <= ?");
        parametros.push(filtros.precioMax);
    }

    // Sin filtros no hay WHERE; con varios, se unen con AND (tienen que cumplirse todos)
    const where = condiciones.length > 0 ? `WHERE ${condiciones.join(" AND ")}` : "";
    // Una columna no puede ir en un ?: el programa elige entre dos textos fijos, nunca lo que escribe el usuario
    const orden = filtros.ordenarPorNombre
        ? "ORDER BY nombre COLLATE NOCASE ASC" // NOCASE: «aceite» y «Arroz» se ordenan juntos, sin mirar mayúsculas
        : "ORDER BY id"; // orden de alta

    const db = await obtenerBase();
    return db.getAllAsync<Producto>(
        `SELECT id, nombre, precio, stock, descontinuado FROM productos ${where} ${orden}`,
        parametros, // getAllAsync también acepta los valores de los ? en un array
    );
}
