/**
 * Tabla `categorias` de la tienda (práctica 35, ampliado en la práctica 37).
 * Crea la tabla si no existe, inserta categorías con `runAsync` y las lee con `getAllAsync`.
 * El nombre es UNIQUE: SQLite rechaza una categoría repetida.
 * P37: `obtenerCategoriasConProductos()`, todas las categorías con sus productos (LEFT JOIN + agrupación).
 */
import { obtenerBase } from "./database";
import type { Producto } from "./productos"; // import type: solo el tipo, no se carga el archivo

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

// P37 · Una categoría con la lista de sus productos (lo que pinta la FlatList)
export type CategoriaConProductos = {
    id: number;
    nombre: string;
    productos: Producto[];
};

// Una fila del JOIN: la categoría y UN producto. Si la categoría no tiene productos,
// llega una sola fila con id = null (y el resto de columnas del producto también null; no se leen)
type FilaCategoriaProducto = {
    categoriaId: number;
    categoria: string;
    id: number | null;
    nombre: string;
    precio: number;
    stock: number;
    descontinuado: number;
};

// P37 · Necesita la columna categoria_id: llamar antes a prepararCategoriaEnProductos()
export async function obtenerCategoriasConProductos(): Promise<CategoriaConProductos[]> {
    const db = await obtenerBase();
    // FROM categorias LEFT JOIN productos: salen TODAS las categorías, también las que no tienen productos
    // (con el JOIN del dossier, una categoría vacía desaparecería)
    const filas = await db.getAllAsync<FilaCategoriaProducto>(`
        SELECT c.id AS categoriaId, c.nombre AS categoria,
               p.id, p.nombre, p.precio, p.stock, p.descontinuado
        FROM categorias AS c
        LEFT JOIN productos AS p ON p.categoria_id = c.id
        ORDER BY c.nombre COLLATE NOCASE, c.id, p.nombre COLLATE NOCASE
    `); // c.id en el orden: aunque dos nombres empaten sin mayúsculas, sus filas no se mezclan

    // De filas planas a una lista de categorías con sus productos.
    // El ORDER BY deja juntas las filas de cada categoría: basta con mirar la última categoría añadida
    const categorias: CategoriaConProductos[] = [];
    for (const fila of filas) {
        let actual = categorias.at(-1); // la última de la lista (undefined si está vacía)
        if (actual?.id !== fila.categoriaId) {
            actual = { id: fila.categoriaId, nombre: fila.categoria, productos: [] }; // empieza otra categoría
            categorias.push(actual);
        }
        if (fila.id !== null) {
            // id null = categoría sin productos: no se añade nada
            actual.productos.push({
                id: fila.id,
                nombre: fila.nombre,
                precio: fila.precio,
                stock: fila.stock,
                descontinuado: fila.descontinuado,
            });
        }
    }
    return categorias;
}
