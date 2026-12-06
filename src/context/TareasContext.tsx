/**
 * Contexto de tareas (práctica 23).
 * Guarda la lista de tareas en un único useState y la comparte con todas las pantallas
 * que envuelve `TareasProvider`, sin pasarla por props. Las pantallas la leen con `useTareas()`.
 */
import { createContext, useContext, useState, type ReactNode } from "react";

export type Tarea = {
    id: number;
    texto: string;
    completada: boolean;
};

type TareasContexto = {
    tareas: Tarea[];
    setTareas: React.Dispatch<React.SetStateAction<Tarea[]>>; // el tipo exacto del setter de useState
};

// Tareas de ejemplo para que la lista no empiece vacía
const TAREAS_INICIALES: Tarea[] = [
    { id: 1, texto: "Repasar la teoría de Context", completada: true },
    { id: 2, texto: "Hacer la práctica 23", completada: false },
    { id: 3, texto: "Preparar la defensa", completada: false },
];

// null hasta que haya un proveedor por encima
const TareasContext = createContext<TareasContexto | null>(null);

export function TareasProvider({ children }: { children: ReactNode }) {
    const [tareas, setTareas] = useState<Tarea[]>(TAREAS_INICIALES); // el estado vive aquí, no en las pantallas

    // En React 19 el propio contexto hace de proveedor (antes: <TareasContext.Provider>)
    return <TareasContext value={{ tareas, setTareas }}>{children}</TareasContext>;
}

export function useTareas() {
    const valor = useContext(TareasContext); // busca el proveedor más cercano hacia arriba
    if (!valor) throw new Error("Falta el proveedor de tareas"); // si no lo hay, falla con un mensaje claro
    return valor; // a partir de aquí TypeScript sabe que no es null
}
