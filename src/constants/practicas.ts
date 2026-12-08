/**
 * Lista de prácticas del índice.
 * Cada entrada tiene el número, el título y la ruta de Expo Router que abre.
 */
import type { Href } from "expo-router";

export type Practica = {
    numero: string; // texto: hay prácticas como «9.1» o «10 y 11»
    titulo: string;
    ruta: Href; // con typedRoutes, TypeScript comprueba que la ruta existe
};

export const PRACTICAS: Practica[] = [
    { numero: "1", titulo: "Hola mundo", ruta: "/practica01" },
    { numero: "2 y 3", titulo: "Contador e InicioScreen", ruta: "/practica02" },
    {
        numero: "4",
        titulo: "PrincipalScreen con tres cajas",
        ruta: "/practica04",
    },
    {
        numero: "5",
        titulo: "Modificar flex dinámicamente",
        ruta: "/practica05",
    },
    { numero: "6", titulo: "Componentes táctiles", ruta: "/practica06" },
    {
        numero: "7",
        titulo: "Nombre y estilos personalizados",
        ruta: "/practica07",
    },
    { numero: "8", titulo: "Círculos dinámicos", ruta: "/practica08" },
    {
        numero: "9",
        titulo: "Distribución, alineación e imágenes",
        ruta: "/practica09",
    },
    { numero: "9.1", titulo: "Imagen aleatoria", ruta: "/practica09-1" },
    {
        numero: "10 y 11",
        titulo: "Calculadora y hook personalizado",
        ruta: "/practica10",
    },
    {
        numero: "12",
        titulo: "Color aleatorio con confirmación",
        ruta: "/practica12",
    },
    { numero: "13", titulo: "Introducir el color", ruta: "/practica13" },
    {
        numero: "14",
        titulo: "Borde activado por Switch",
        ruta: "/practica14",
    },
    { numero: "15", titulo: "Completar el formulario", ruta: "/practica15" },
    { numero: "16", titulo: "Lista de productos", ruta: "/practica16" },
    {
        numero: "17",
        titulo: "Tarjetas para calcular el IMC",
        ruta: "/practica17",
    },
    { numero: "18", titulo: "Diario de emociones", ruta: "/practica18" },
    {
        numero: "19",
        titulo: "Insertar emoticonos en el texto",
        ruta: "/practica19",
    },
    { numero: "20", titulo: "Primer Stack", ruta: "/stack/p20" },
    {
        numero: "21",
        titulo: "Stack con tres pantallas",
        ruta: "/stack/p21",
    },
    {
        numero: "22",
        titulo: "Personalizar la cabecera",
        ruta: "/stack/p22",
    },
    { numero: "23", titulo: "Lista de tareas", ruta: "/stack/p23" },
    {
        numero: "24",
        titulo: "Drawer con tareas y «About»",
        ruta: "/drawer/p24",
    },
    {
        numero: "25",
        titulo: "Personalización y orientación del Drawer",
        ruta: "/drawer/p25",
    },
    { numero: "26", titulo: "Aplicación de mascotas", ruta: "/drawer/p26/gatos" }, // no hay index: se abre en Gatos
    { numero: "27", titulo: "Tabs combinadas con Stack", ruta: "/tabs/p27/inicio" }, // no hay index: se abre en Inicio
    { numero: "28", titulo: "Aplicación Pokémon", ruta: "/stack/p28" },
    {
        numero: "29",
        titulo: "Localización del dispositivo",
        ruta: "/practica29",
    },
    { numero: "30", titulo: "Historial de ubicaciones", ruta: "/practica30" },
    { numero: "31", titulo: "Contenido web y noticias", ruta: "/stack/p31" },
    { numero: "32", titulo: "Guardar personas", ruta: "/practica32" },
    { numero: "33", titulo: "Recuperar personas", ruta: "/practica33" },
    { numero: "34", titulo: "Tienda de productos", ruta: "/tabs/p34/nuevo" }, // no hay index: se abre en Nuevo
    { numero: "35", titulo: "Crear categorías", ruta: "/tabs/p35/categorias" }, // se abre en la pestaña nueva
    { numero: "36", titulo: "Asignar categorías a productos", ruta: "/tabs/p36/nuevo" },
    { numero: "37", titulo: "Mostrar las categorías", ruta: "/tabs/p37/por-categoria" }, // se abre en la pestaña nueva
];
