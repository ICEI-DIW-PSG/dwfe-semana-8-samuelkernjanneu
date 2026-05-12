const catalogo = [
{
id: 1,
titulo: "John Wick",
tipo: "filme",
ano: 2014,
genero: ["ficção cientifica" , "ação"],
nota: 8.6,
assistido: true
},

{
    id: 2,
    titulo: "Carros 2",
    tipo: "filme",
    ano: 2011,
    genero: ["Animação" , "Ação"],
    nota: 6.2,
    assistido: true
}

{
    id: 3,
    titulo: "Breaking Bad",
    tipo:"Série",
    ano: 2008,
    genero: ["Drama" , "Suspense"],
    nota: 10,
    assistido: false
}

{
    id: 4,
    titulo: "Rick and Morty",
    tipo: "Série",
    ano: 2013,
    genero: ["Animação" , "Comédia"],
    nota: 9.8,
    assistido: true
}

{
    id:5,
    titulo: "Homem-Aranha",
    tipo: "Série",
    ano: 2026,
    genero: ["Ficção" , "Ação"],
    nota: 9.9,
    assistido: false
}

{
    id: 6,
    titulo: "Tropa de Elite",
    tipo: "Filme",
    ano: 2025,
    genero: ["Ação" , "Drama Policial"],
    nota: 8.7,
    assistido: true
}

]

console.log(catalogo);

console.log("Titulo do primeiro item:");
console.log(catalogo[0].titulo);

console.log("Ano do ultimo titulo:");
console.log(catalogo[catalogo.length-1].ano);

console.log("Segundo gênero do terceiro item:");
if (catalago[2].generos.length > 1) {
    console.log(catalogo[2].generos[1])
}
else {
    console.log("O terceiro item possui apenas um genêro!");
}

console.log("Lista de titulos:");

for (let i = 0; i< catalogo.length; i++){
    console.log((catalago[i]).titulo);
}

let somaNotas =0;
let quantidadeFilmes = 0;
let quantidadeSeries = 0;
let naoAssistidos = 0;

for (let i = 0; i <catalogo.length; i++) {
    somaNotas += catalago[i].nota;

    if (catalogo[i].tipo === "filme"){
        quantidadeFilmes++
    }
    if (catalogo[i].tipo === "serie"){
        quantidadeSeries++
    }
    if (catalogo[i].assistido === false){
        naoAssistidos++;
    }
}

let mediaNotas = somaNotas / catalogo. length;

console.log("Média geral das notas:");
console.log(mediaNotas.toFixed(2));

