/** Ruta de la práctica 4 · PrincipalScreen, con zona segura (la pantalla no la tiene). */
import ZonaSegura from "../components/ZonaSegura";
import PrincipalScreen from "../screens/PrincipalScreen";

export default function Practica04() {
    return (
        <ZonaSegura fondo="#b9b9b9">
            <PrincipalScreen />
        </ZonaSegura>
    );
}