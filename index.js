// --- CONFIGURACIÓ BÀSICA ---


// Variables que guardaran l'estat actual
const paraulesCandidates = ['PISOS PICADOS','POLVORIN POLVORIENTO','FINCA FRENESI','PARQUE PLACENTERO','PUEBLO TOMATE','TEMPLO TOMATE','ALAMEDA AFLIGIDA','INDUSTRIAS STARK','BALSA BOTÍN','SOTO SOLITARIO','RINCÓN RENCOROSO','LA AGENCIA','LA FORTILLA','EL TIBURON','SETOS SAGRADOS','CASTILLO CORAL','OASIS OSTENTOSO','SOCIEDAD SIBARITA','ARENAS ARDIENTES','LA GRUTA','PANTANO PEGAJOSO','INDUSTRIAS INODORAS']
// const paraulesCandidates = ['FURBO']
let paraulaOriginal = '';
let paraulaXifrada = '';

// Referències al DOM
const spanCodiXifrat = document.getElementById("codiXifrat");
const inputParaulaSecreta = document.getElementById("paraulaSecreta");
const btnComprova = document.getElementById("btnComprova");
const btnNouCodi = document.getElementById("btnNouCodi");
const missatge = document.getElementById("missatge");
const zonaPrivada = document.getElementById("zonaPrivada");

xifraParaula()



// OBLIGATORI: Xifra una paraula segons unes regles inventades
function xifraParaula() {

    calcularSecreta();
    paraulaXifrada = paraulaOriginal

    canviarLletra('A', '4');
    canviarLletra('O', '0');
    canviarLletra('I', '1');
    canviarLletra('V', 'U');
    canviarLletra('U', 'V');
    canviarLletra('C', '(');
    canviarLletra('E', '€');
    canviarLletra('H', '#');
    canviarLletra('L', '|_');
    canviarLletra('S', '$');
    canviarLletra('T', '7');
    girarLletres(paraulaXifrada);
    // inicials(paraulaXifrada);
    principiFinal(paraulaXifrada);
    noEspais(paraulaXifrada);
    girarParaula(paraulaXifrada);
    spanCodiXifrat.innerText = paraulaXifrada;


}

function calcularSecreta() {
    numAleatori = Math.floor(Math.random() * paraulesCandidates.length);
    paraulaOriginal = paraulesCandidates[numAleatori]

}




// OBLIGATORI: Comprova si l'usuari pot accedir
function comprovaAcces() {
    let resposta = document.getElementById("paraulaSecreta").value
    console.log(resposta, paraulaOriginal)
    if(resposta.toUpperCase() === paraulaOriginal) {
        mostraMissatge("Siiuuu", "ok")
    }else{
        mostraMissatge("Noo...", "error")
    }
    console.log(resposta)
}


// OPCIONAL: Inicialitza una nova paraula aleatòria quan carrega
function generaNouCodi() {
    paraulaxifrada = ''
    calcularSecreta();
    spanCodiXifrat.innerText = paraulaOriginal;
    console.log(paraulaOriginal)
    xifraParaula()
}

// OPCIONAL: Mostra missatge al paràgraf corresponent
function mostraMissatge(text, tipus) {
    missatge.textContent = text;
    missatge.classList.remove("error", "ok");

    if (tipus === "error") {
        missatge.classList.add("error");
    } else if (tipus === "ok") {
        missatge.classList.add("ok");
    }
}



// Quan la pàgina carregui, generem un primer codi
// window.addEventListener("DOMContentLoaded", generaNouCodi);

// Botó "Comprova accés"
btnComprova.addEventListener("click", comprovaAcces);

// Botó "Nou codi"
btnNouCodi.addEventListener("click", generaNouCodi);

// Permetre prémer Enter dins l'input per comprovar
inputParaulaSecreta.addEventListener("keydown", function (event) {
    if (event.key === "Enter") {
        comprovaAcces();
    }
})


//substitueix la lletra pel caràcter indicat
function canviarLletra (inicial, final){
    paraulaXifrada = paraulaXifrada.toUpperCase()
    paraulaXifrada = paraulaXifrada.replaceAll(inicial, final);
}


//posa la paraula encriptada entre arteriscs
function principiFinal(p) {
    paraulaXifrada = '*' + p + '*'
}


//substitueix els espais per les dues barres(//)
function noEspais(p){
    let solucio=''
    for (let i = 0; i < p.length; i++){
        if(p.charAt(i) === ' '){
            solucio += '//'
        }else{
            solucio += p.charAt(i)
        }
    }
    paraulaXifrada = solucio;
}


//canvia la primera lletra de la paraula per la darrera
function girarLletres(p){
    let primer = p.charAt(0)
    let darrer = p.charAt(p.length-1)
    console.log(primer,darrer)
    let solucio =''
    solucio = darrer
    for (let i = 1; i<= p.length-2;i++){
        solucio+= p.charAt(i)
    }
    solucio +=primer
    paraulaXifrada = solucio
}

function girarParaula(text){
    let solucio = 0
    for(let i = 0; i < text.length ; i++){
        solucio += text.charAt(text.length -1 -i);
    }
    paraulaXifrada = solucio
}



// function inicials(p){
//     let solucio = ''
//     solucio += p.charAt(0)
//     for (let i = 0; i < p.length; i++){
//         if(p.charAt(i) === ' '){
//             solucio += p.charAt(i+1)
//         }else{
//             solucio += p.charAt(i)
//         }
//     }
//     paraulaXifrada = solucio
//}


