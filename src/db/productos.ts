/**
 * Tabla `productos` de la tienda (práctica 34, ampliado en la práctica 36).
 * Crea la tabla si no existe, inserta productos con `runAsync` y parámetros,
 * y los busca con un `SELECT` parametrizado que solo lleva los filtros que se usan.
 * P36: migración que añade la columna `categoria_id` (clave externa a `categorias`) sin borrar nada,
 * alta de productos con categoría y búsqueda con `LEFT JOIN` que trae el nombre de la categoría.
 */
import { prepararTablaCategorias } from "./categorias";
import { obtenerBase } from "./database";

// Una fila tal como sale de la base: con id, y descontinuado como número (0 o 1), no como booleano
export type Producto = {
    id: number;
    nombre: string;
    precio: number;
    stock: number;
    descontinuado: number;
    categoria?: string | null; // P36: solo con el JOIN; null = producto sin categoría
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

// P36 · Migración: añade categoria_id a la tabla que ya existe, conservando los productos guardados
async function migrarCategoriaEnProductos() {
    await prepararTablaProductos();
    await prepararTablaCategorias(); // la tabla a la que va a apuntar la clave externa
    const db = await obtenerBase();
    // Una fila por columna de la tabla: { cid, name, type, notnull, dflt_value, pk }
    const columnas = await db.getAllAsync<{ name: string }>("PRAGMA table_info(productos)");
    const yaMigrada = columnas.some((columna) => columna.name === "categoria_id");
    if (!yaMigrada) {
        // Sin esta comprobación, la segunda vez fallaría con «duplicate column name»
        // Los productos que ya había se quedan con categoria_id = NULL (sin categoría)
        await db.execAsync("ALTER TABLE productos ADD COLUMN categoria_id INTEGER REFERENCES categorias(id);");
    }
}

let migracion: Promise<void> | null = null; // null hasta que alguna pantalla la pide

// Mismo truco que obtenerBase(): se guarda la PROMESA, así la migración solo se hace una vez
// aunque dos pestañas la pidan a la vez
export function prepararCategoriaEnProductos() {
    if (migracion === null) {
        migracion = migrarCategoriaEnProductos();
    }
    return migracion;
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

// P36 · Igual que insertarProducto, pero guarda también el id de la categoría (la referencia, no el nombre).
// Es otra función porque la columna categoria_id solo existe después de la migración
export async function insertarProductoConCategoria(producto: NuevoProducto, categoriaId: number): Promise<number> {
    const db = await obtenerBase();
    const resultado = await db.runAsync(
        "INSERT INTO productos (nombre, precio, stock, descontinuado, categoria_id) VALUES (?, ?, ?, ?, ?)",
        producto.nombre,
        producto.precio,
        producto.stock,
        producto.descontinuado ? 1 : 0,
        categoriaId, // si no existe en categorias, la clave externa lo rechaza (FOREIGN KEY constraint failed)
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

// P36: conCategoria = true añade el LEFT JOIN con categorias (solo después de la migración)
export async function buscarProductos(filtros: FiltrosProductos, conCategoria = false): Promise<Producto[]> {
    const condiciones: string[] = []; // trozos del WHERE, cada uno con su ?
    const parametros: (string | number)[] = []; // valor de cada ?, en el mismo orden

    // p. = columna de productos. Con el JOIN hace falta: categorias también tiene «nombre» (ambiguous column name)
    if (filtros.texto !== "") {
        condiciones.push("p.nombre LIKE ?");
        parametros.push(`%${filtros.texto}%`); // % = «cualquier cosa»: el nombre CONTIENE el texto
    }
    if (filtros.precioMin !== null) {
        condiciones.push("p.precio >= ?");
        parametros.push(filtros.precioMin);
    }
    if (filtros.precioMax !== null) {
        condiciones.push("p.precio <= ?");
        parametros.push(filtros.precioMax);
    }

    // Sin filtros no hay WHERE; con varios, se unen con AND (tienen que cumplirse todos)
    const where = condiciones.length > 0 ? `WHERE ${condiciones.join(" AND ")}` : "";
    // Una columna no puede ir en un ?: el programa elige entre dos textos fijos, nunca lo que escribe el usuario
    const orden = filtros.ordenarPorNombre
        ? "ORDER BY p.nombre COLLATE NOCASE ASC" // NOCASE: «aceite» y «Arroz» se ordenan juntos, sin mirar mayúsculas
        : "ORDER BY p.id"; // orden de alta

    // LEFT JOIN y no JOIN: con JOIN desaparecerían los productos sin categoría (categoria_id NULL)
    const columnas = conCategoria
        ? "p.id, p.nombre, p.precio, p.stock, p.descontinuado, c.nombre AS categoria"
        : "p.id, p.nombre, p.precio, p.stock, p.descontinuado";
    const tablas = conCategoria
        ? "productos AS p LEFT JOIN categorias AS c ON c.id = p.categoria_id" // une cada producto con SU categoría
        : "productos AS p";

    const db = await obtenerBase();
    return db.getAllAsync<Producto>(
        `SELECT ${columnas} FROM ${tablas} ${where} ${orden}`,
        parametros, // getAllAsync también acepta los valores de los ? en un array
    );
}
