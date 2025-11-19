// -----------------------------
// FUNCIONES PRINCIPALES
// -----------------------------

function obtenerTexto() {
    return document.getElementById("texto").value;
}

function mostrar(mensaje) {
    document.getElementById("resultados").innerText = mensaje;
}

// 1. Contar palabras
function contarPalabras(texto) {
    let contador = 0;
    let dentro = false;

    for (let i = 0; i < texto.length; i++) {
        if (texto[i] !== " " && texto[i] !== "\n") {
            if (!dentro) contador++;
            dentro = true;
        } else {
            dentro = false;
        }
    }
    return contador;
}

// 2. Contar signos
function contarSignos(texto) {
    let signos = '.,;:!?¿¡"';
    let contador = 0;

    for (let i = 0; i < texto.length; i++) {
        if (signos.includes(texto[i])) contador++;
    }
    return contador;
}

// 3. Contar vocales
function contarVocales(texto) {
    let vocales = "aeiouAEIOUáéíóúÁÉÍÓÚ";
    let contador = 0;

    for (let i = 0; i < texto.length; i++) {
        if (vocales.includes(texto[i])) contador++;
    }
    return contador;
}

// 4. Contar consonantes
function contarConsonantes(texto) {
    let vocales = "aeiouAEIOUáéíóúÁÉÍÓÚ";
    let consonantes = 0;

    for (let i = 0; i < texto.length; i++) {
        let c = texto[i];
        if ((c >= 'A' && c <= 'Z') || (c >= 'a' && c <= 'z')) {
            if (!vocales.includes(c)) consonantes++;
        }
    }
    return consonantes;
}

// 5. Contar dígitos
function contarDigitos(texto) {
    let numeros = "0123456789";
    let contador = 0;

    for (let i = 0; i < texto.length; i++) {
        if (numeros.includes(texto[i])) contador++;
    }
    return contador;
}

// 6. Palabras con mayúscula inicial
function contarPalabraMayusculaInicial(texto) {
    let contador = 0;

    for (let i = 0; i < texto.length; i++) {
        if ((i === 0 || texto[i - 1] === " " || texto[i - 1] === "\n") && texto[i] >= 'A' && texto[i] <= 'Z') {
            contador++;
        }
    }
    return contador;
}

// 7. Palabras con minúscula inicial
function contarPalabraMinusculaInicial(texto) {
    let contador = 0;

    for (let i = 0; i < texto.length; i++) {
        if ((i === 0 || texto[i - 1] === " " || texto[i - 1] === "\n") && texto[i] >= 'a' && texto[i] <= 'z') {
            contador++;
        }
    }
    return contador;
}

// 8. Contar párrafos
function contarParrafos(texto) {
    if (texto.length === 0) return 0;

    let contador = 1;
    for (let i = 0; i < texto.length; i++) {
        if (texto[i] === "\n") contador++;
    }
    return contador;
}

// 9. Invertir texto
function invertirTexto(texto) {
    let invertido = "";
    for (let i = texto.length - 1; i >= 0; i--) invertido += texto[i];
    return invertido;
}

// 10. Total de caracteres
function contarTotalCaracteres(texto) {
    return texto.length;
}

// 13. Caracteres en posiciones pares
function contarPares(texto) {
    let c = 0;
    for (let i = 0; i < texto.length; i += 2) c++;
    return c;
}

// 14. Caracteres en posiciones impares
function contarImpares(texto) {
    let c = 0;
    for (let i = 1; i < texto.length; i += 2) c++;
    return c;
}

// -----------------------------
// FUNCIONES ESPECIALES CON INPUT
// -----------------------------

function buscarPalabra() {
    let texto = obtenerTexto();
    let palabra = prompt("Ingrese la palabra a buscar:");

    if (!palabra) return;

    let existe = false;
    let temp = "";

    for (let i = 0; i <= texto.length; i++) {
        if (i < texto.length && texto[i] !== " " && texto[i] !== "\n") {
            temp += texto[i];
        } else {
            if (temp === palabra) existe = true;
            temp = "";
        }
    }

    mostrar(existe ? `La palabra '${palabra}' SÍ existe` : `La palabra '${palabra}' NO existe`);
}

function contarCaracter() {
    let texto = obtenerTexto();
    let caracter = prompt("Ingrese el carácter a contar:");
    if (!caracter) return;

    let contador = 0;
    for (let i = 0; i < texto.length; i++) {
        if (texto[i] === caracter) contador++;
    }

    mostrar(`El carácter '${caracter}' aparece ${contador} veces.`);
}

function agregarInicio() {
    let texto = obtenerTexto();
    let extra = prompt("Texto a agregar al inicio:");
    if (!extra) return;

    document.getElementById("texto").value = extra + " " + texto;
}

function agregarFinal() {
    let texto = obtenerTexto();
    let extra = prompt("Texto a agregar al final:");
    if (!extra) return;

    document.getElementById("texto").value = texto + " " + extra;
}

// -----------------------------
// MOSTRAR TODAS LAS ESTADÍSTICAS
// -----------------------------

function mostrarEstadisticas() {
    let txt = obtenerTexto();

    let mensaje =
`Palabras: ${contarPalabras(txt)}
Signos de puntuación: ${contarSignos(txt)}
Vocales: ${contarVocales(txt)}
Consonantes: ${contarConsonantes(txt)}
Dígitos: ${contarDigitos(txt)}
Palabras con mayúscula inicial: ${contarPalabraMayusculaInicial(txt)}
Palabras con minúscula inicial: ${contarPalabraMinusculaInicial(txt)}
Párrafos: ${contarParrafos(txt)}
Total de caracteres: ${contarTotalCaracteres(txt)}
Caracteres pares: ${contarPares(txt)}
Caracteres impares: ${contarImpares(txt)}
Texto invertido:
${invertirTexto(txt)}`;

    mostrar(mensaje);
}

