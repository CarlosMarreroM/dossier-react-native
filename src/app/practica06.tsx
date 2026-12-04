/** Ruta de la práctica 6 · TouchScreen, con zona segura (la pantalla no la tiene). */
import ZonaSegura from "../components/ZonaSegura";
import TouchScreen from "../screens/TouchScreen";

export default function Practica06() {
    return (
        <ZonaSegura fondo="#b9b9b9">
            <TouchScreen />
        </ZonaSegura>
    );
}