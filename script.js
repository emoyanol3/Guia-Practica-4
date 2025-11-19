/*2. Contar los signos de puntuación
o Contar: .,;:!?¿¡"

o Ejemplo entrada: "Hola, ¿cómo estás?"
o Salida: "Signos de puntuación: 3"
*/
function contarSignos(){
let texto=prompt("Ingrese un texto: ")
let signos='.,;:!?¿¡"'
let contador=0
for(let i=0;i<texto.length;i++){
    if(signos.includes(texto[i])){
        contador++
    }
}
console.log("Signos de puntuación: "+ contador)
}
contarSignos()

/*3.Contar las vocales
o Vocales: a, e, i, o, u (mayúsculas y minúsculas).
o Ejemplo entrada: "Educación"
o Salida: "Cantidad de vocales: 5"
*/

function contarVocales(){
    let texto=prompt("Ingrese un texto: ")
    let vocales="aeiouAEIOUáéíóú"
    let contador=0
    
for(let i=0;i<texto.length;i++){
    if(vocales.includes(texto[i])){
        contador++
    }
}    
console.log("Cantidad de vocales: "+contador)
    
}
contarVocales()

/*4. Contar los consonantes
o Letras alfabéticas que no sean vocales.
o Ejemplo entrada: "Hola"
o Salida: "Cantidad de consonantes: 2"
*/

function contarConsonantes(){
    let texto=prompt("Ingrese un texto: ")
    let vocales="aeiouAEIOUáéíóú"
    let contador=0
    
for(let i=0;i<texto.length;i++){
    if(vocales.includes(texto[i])){
        
    }
    else{
        contador++
    }
}    
console.log("Cantidad de consonantes: "+contador)
    
}
contarConsonantes()

/*5.Contar los dígitos
o Caracteres numéricos 0–9.
o Ejemplo entrada: "Mi clave es 1234"
o Salida: "Cantidad de dígitos: 4"
*/

function contarDigitos(){
let texto=prompt("Ingrese un texto: ")
let numeros="0123456789"
let contador=0

for(let i=0;i<texto.length;i++){
    if(numeros.includes(texto[i])){
        contador++
    }
}
console.log("Cantidad de dígitos: "+contador)   
}
contarDigitos()

/*6.Contar palabras que empiezan en mayúscula
o Detectar la primera letra de cada palabra.
o Ejemplo entrada: "Hola mundo Bonito"
o Salida: "Palabras con mayúscula inicial: 2"
*/

function contarPalabraMayusculaInicial(){
let texto=prompt("Ingrese un texto: ")
let contador=0


for(let i=0;i<texto.length;i++){
    if(i==0||texto[i-1]==" "){
        let palabra=texto[i]
    if(palabra>="A"&&palabra<="Z"){
        contador++
    }
    }
}
console.log("Palabras con mayúscula inicial: "+contador)      
}
contarPalabraMayusculaInicial()

/*7.Contar palabras que empiezan en minúscula
o Igual que el anterior, pero verificando minúscula.
o Ejemplo entrada: "hola Mundo bonito"
o Salida: "Palabras con minúscula inicial: 2"
*/

function contarPalabraMinusculaInicial(){
let texto=prompt("Ingrese un texto: ")
let contador=0


for(let i=0;i<texto.length;i++){
    if(i==0||texto[i-1]==" "){
        let palabra=texto[i]
    if(palabra>="a"&&palabra<="z"){
        contador++
    }
    }
}
console.log("Palabras con Minuscula inicial: "+contador)      
}
contarPalabraMinusculaInicial()
/*9.Invertir el texto completo
o Construir un nuevo texto recorriendo la cadena desde el final hasta el inicio.
o Ejemplo entrada: "Hola"
o Salida: "aloH"
*/

function invertirTexto(){
let texto=prompt("Ingrese un texto: ")
let invertir=""

for(let i=texto.length-1;i>=0;i--){
    invertir+=texto[i]
}
console.log(invertir)
}
invertirTexto()

/*10.Contar todos los caracteres
o Contar absolutamente todo: letras, números, signos, espacios.
o Ejemplo entrada: "Hola 123!"
o Salida: "Total de caracteres: 9"
*/

function ContarTodo(){
let texto=prompt("Ingrese un texto: ")
let contador=0
for(let i=0;i<texto.length;i++){
    contador++
}
console.log("Total de caracteres: "+contador)
}
ContarTodo()

