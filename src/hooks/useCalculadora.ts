/**
 * Hook useCalculadora (prácticas 10 y 11).
 * Guarda el estado de la calculadora y decide qué hacer con cada tecla pulsada.
 * Devuelve el número que se muestra (`numero`) y `pulsar`, que recibe el texto de la tecla.
 */
import { useState } from "react";

export default function useCalculadora() {
    const [numero, setNumero] = useState("0"); // número en pantalla, guardado como texto

    function escribirDigito(digito: string) {
        setNumero((actual) => (actual === "0" ? digito : actual + digito)); // el 0 inicial se sustituye: nunca «07»
    }

    function escribirPunto() {
        setNumero((actual) => (actual.includes(".") ? actual : actual + ".")); // un solo punto por número
    }

    function limpiar() {
        setNumero("0");
    }

    // Punto de entrada único: la pantalla solo dice qué tecla se pulsó
    function pulsar(tecla: string) {
        if (/^\d$/.test(tecla)) {
            escribirDigito(tecla); // un único dígito del 0 al 9
        } else if (tecla === ".") {
            escribirPunto();
        } else if (tecla === "AC") {
            limpiar();
        }
        // ±, %, operadores e = se añaden en los pasos siguientes
    }

    return { numero, pulsar };
}
