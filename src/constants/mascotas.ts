/**
 * Datos de la práctica 26 · Aplicación de mascotas.
 * El tipo `Mascota` y la lista de mascotas. La usan el listado (filtrando por especie)
 * y la ficha de detalle (buscando por id), por eso está aquí y no en una pantalla.
 * También `textoEdad`, que usan la tarjeta y la ficha. Los colores están en theme/mascotas.
 * Fotos remotas: gatos de thecatapi.com y perros de dog.ceo.
 */

export type Especie = "gato" | "perro"; // solo admite estos dos textos

export type Mascota = {
    id: number; // único entre todas las mascotas, no solo dentro de su especie
    nombre: string;
    especie: Especie;
    raza: string;
    edad: number; // en años
    sexo: "Macho" | "Hembra";
    descripcion: string;
    foto: string; // URL de la imagen remota
};

// «1 año» en singular y «5 años» en plural
export function textoEdad(edad: number) {
    return edad === 1 ? "1 año" : `${edad} años`;
}

export const MASCOTAS: Mascota[] = [
    {
        id: 1,
        nombre: "Misi",
        especie: "gato",
        raza: "Común europeo",
        edad: 5,
        sexo: "Hembra",
        descripcion: "Tranquila y casera. Su sitio favorito es el sofá del salón.",
        foto: "https://cdn2.thecatapi.com/images/bob.jpg",
    },
    {
        id: 2,
        nombre: "Oreo",
        especie: "gato",
        raza: "Común europeo",
        edad: 3,
        sexo: "Macho",
        descripcion: "Duerme hecho una bola y le encanta jugar con los cordones.",
        foto: "https://cdn2.thecatapi.com/images/anm.jpg",
    },
    {
        id: 3,
        nombre: "Pelusa",
        especie: "gato",
        raza: "Común europeo",
        edad: 1,
        sexo: "Hembra",
        descripcion: "La más pequeña de la casa: no se separa de su peluche.",
        foto: "https://cdn2.thecatapi.com/images/avq.jpg",
    },
    {
        id: 4,
        nombre: "Naranjito",
        especie: "gato",
        raza: "Común europeo",
        edad: 4,
        sexo: "Macho",
        descripcion: "Curioso y muy flexible. Siempre anda buscando algo que olisquear.",
        foto: "https://cdn2.thecatapi.com/images/9vt.jpg",
    },
    {
        id: 5,
        nombre: "Nala",
        especie: "perro",
        raza: "Labrador retriever",
        edad: 1,
        sexo: "Hembra",
        descripcion: "Cachorra juguetona. Le encanta la playa y correr detrás de la pelota.",
        foto: "https://images.dog.ceo/breeds/labrador/n02099712_7164.jpg",
    },
    {
        id: 6,
        nombre: "Thor",
        especie: "perro",
        raza: "Husky siberiano",
        edad: 4,
        sexo: "Macho",
        descripcion: "Tiene mucha energía: necesita paseos largos y lleva mal el calor.",
        foto: "https://images.dog.ceo/breeds/husky/n02110185_698.jpg",
    },
    {
        id: 7,
        nombre: "Lola",
        especie: "perro",
        raza: "Beagle",
        edad: 6,
        sexo: "Hembra",
        descripcion: "Tiene un olfato increíble y es muy cariñosa con los niños.",
        foto: "https://images.dog.ceo/breeds/beagle/n02088364_17671.jpg",
    },
    {
        id: 8,
        nombre: "Max",
        especie: "perro",
        raza: "Pastor alemán",
        edad: 7,
        sexo: "Macho",
        descripcion: "Obediente y protector. Aprende órdenes nuevas enseguida.",
        foto: "https://images.dog.ceo/breeds/german-shepherd/n02106662_248.jpg",
    },
];
