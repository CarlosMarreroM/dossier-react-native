/** Ruta de la práctica 24 · Drawer con tareas y «About» (listado de tareas). */
import ListaTareasScreen from "../../../../screens/ListaTareasScreen";

export default function TareasP24() {
    return <ListaTareasScreen rutaEditar="/drawer/p24/editar" />; // editar dentro de este Stack, no en el de la 23
}
