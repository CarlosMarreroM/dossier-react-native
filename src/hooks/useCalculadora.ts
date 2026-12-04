/**
 * Hook useCalculadora (prácticas 10 y 11).
 * Guarda el estado de la calculadora y decide qué hacer con cada tecla pulsada.
 * Devuelve el número que se muestra (`numero`), la operación pendiente (`operacionPendiente`),
 * el operador que espera el segundo número (`operadorActivo`) y `pulsar`, que recibe el texto de la tecla.
 */
import { useState } from "react";
import { MAX_DIGITOS, TEXTO_ERROR } from "../constants/calculadora";
import type { Operacion } from "../constants/calculadora";
import {
    calcularPorcentaje,
    contarDigitos,
    esOperacion,
    formatearNumero,
    operar,
} from "../utils/calculadora";

export default function useCalculadora() {
    const [numero, setNumero] = useState("0"); // número en pantalla, como texto
    const [anterior, setAnterior] = useState<number | null>(null); // primer número de la operación
    const [operacion, setOperacion] = useState<Operacion | null>(null); // operador pendiente
    const [empezarNuevo, setEmpezarNuevo] = useState(false); // el próximo dígito sustituye lo que hay en pantalla
    const [esperandoSegundo, setEsperandoSegundo] = useState(false); // fix: operador elegido, sin segundo número aún

    // Estado derivado; se calcula en cada render a partir de anterior y operacion
    const operacionPendiente =
        anterior !== null && operacion !== null
            ? `${formatearNumero(anterior)} ${operacion}`
            : "";

    // Estado derivado; operador elegido que todavía espera el segundo número
    const operadorActivo =
        esperandoSegundo && operacion !== null ? operacion : null; // fix: ya no se resalta tras el %

    // Único sitio que muestra un resultado; si no es válido (dividir entre 0), muestra Error
    function mostrarResultado(valor: number): boolean {
        if (!Number.isFinite(valor)) {
            setNumero(TEXTO_ERROR);
            setAnterior(null);
            setOperacion(null);
            setEmpezarNuevo(true);
            setEsperandoSegundo(false); // fix
            return false;
        }
        setNumero(formatearNumero(valor));
        setEmpezarNuevo(true);
        return true;
    }

    function escribirDigito(digito: string) {
        setEsperandoSegundo(false); // fix: ya se está escribiendo el segundo número
        if (empezarNuevo) {
            setNumero(digito); // sustituye lo que hay (un resultado, el primer número o Error)
            setEmpezarNuevo(false);
            return;
        }
        setNumero((actual) => {
            if (contarDigitos(actual) >= MAX_DIGITOS) return actual; // no se añaden más dígitos
            if (actual === "0") return digito; // el 0 inicial se sustituye: nunca «07»
            if (actual === "-0") return "-" + digito; // tras ±, «-0» + 5 = «-5»
            return actual + digito;
        });
    }

    function escribirPunto() {
        setEsperandoSegundo(false); // fix
        if (empezarNuevo) {
            setNumero("0."); // un punto al empezar número equivale a «0.»
            setEmpezarNuevo(false);
            return;
        }
        setNumero((actual) => (actual.includes(".") ? actual : actual + ".")); // un solo punto por número
    }

    function limpiar() {
        setNumero("0");
        setAnterior(null); // AC olvida también la operación pendiente
        setOperacion(null);
        setEmpezarNuevo(false);
        setEsperandoSegundo(false); // fix
    }

    // Quita o pone el «-» delante del texto, sin convertirlo a número
    function cambiarSigno() {
        setNumero((actual) =>
            actual.startsWith("-") ? actual.slice(1) : "-" + actual,
        );
    }

    // El % se calcula según la operación pendiente (100 - 20 % → 20)
    function porcentaje() {
        mostrarResultado(
            calcularPorcentaje(Number(numero), anterior, operacion),
        );
        setEsperandoSegundo(false); // fix: el resultado del % es el segundo número
    }

    function elegirOperacion(nueva: Operacion) {
        // Si había operación pendiente y ya hay segundo número, se calcula antes de seguir
        if (anterior !== null && operacion !== null && !esperandoSegundo) {
            // fix: antes era !empezarNuevo
            const resultado = operar(anterior, Number(numero), operacion);
            if (!mostrarResultado(resultado)) return; // Error: no se sigue encadenando
            setAnterior(Number(formatearNumero(resultado))); // el resultado pasa a ser el primer número
        } else {
            setAnterior(Number(numero)); // primera operación, o cambio de operador (2 + x)
        }
        setOperacion(nueva);
        setEmpezarNuevo(true);
        setEsperandoSegundo(true); // fix
    }

    // Hace la cuenta pendiente con el número en pantalla
    function calcularResultado() {
        if (anterior === null || operacion === null) return; // no hay nada que calcular
        if (esperandoSegundo) {
            // fix: falta el segundo número (3 + =): se cancela la operación y queda el 3
            setAnterior(null);
            setOperacion(null);
            setEsperandoSegundo(false);
            return;
        }
        const resultado = operar(anterior, Number(numero), operacion);
        setAnterior(null);
        setOperacion(null);
        mostrarResultado(resultado); // comprueba el error
    }

    // Punto de entrada único: la pantalla solo dice qué tecla se pulsó
    function pulsar(tecla: string) {
        const esDigito = /^\d$/.test(tecla); // un único dígito del 0 al 9

        // Con Error en pantalla solo se puede empezar un número o borrar
        if (
            numero === TEXTO_ERROR &&
            !esDigito &&
            tecla !== "." &&
            tecla !== "AC"
        )
            return;

        if (esDigito) {
            escribirDigito(tecla);
        } else if (tecla === ".") {
            escribirPunto();
        } else if (tecla === "AC") {
            limpiar();
        } else if (tecla === "±") {
            cambiarSigno();
        } else if (tecla === "%") {
            porcentaje();
        } else if (esOperacion(tecla)) {
            elegirOperacion(tecla); // aquí TypeScript ya sabe que tecla es una Operacion
        } else if (tecla === "=") {
            calcularResultado();
        }
    }

    return { numero, operacionPendiente, operadorActivo, pulsar };
}
