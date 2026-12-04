/** Ruta de la Practica 7 · EstilosScreen, con zona segura (la pantalla no la tiene). */
import ZonaSegura from "../components/ZonaSegura";
import EstilosScreen from "../screens/EstilosScreen";

export default function Practica07() {
    return (
        <ZonaSegura fondo="#b9b9b9">
            <EstilosScreen />
        </ZonaSegura>
    );
}