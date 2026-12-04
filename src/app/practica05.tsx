/** Ruta de la práctica 5 · FlexScreen, con zona segura (la pantalla no la tiene). */
import ZonaSegura from "../components/ZonaSegura";
import FlexScreen from "../screens/FlexScreen";

export default function Practica05() {
    return (
        <ZonaSegura fondo="#b9b9b9">
            <FlexScreen />
        </ZonaSegura>
    );
}