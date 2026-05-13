const catalogo = [
{
id: 1,
titulo: "John Wick",
tipo: "filme",
ano: 2014,
generos: ["ficção cientifica", "ação"],
nota: 8.6,
assistido: true
},

{
id: 2,
titulo: "Carros 2",
tipo: "filme",
ano: 2011,
generos: ["Animação", "Ação"],
nota: 6.2,
assistido: true
},

{
id: 3,
titulo: "Breaking Bad",
tipo: "serie",
ano: 2008,
generos: ["Drama", "Suspense"],
nota: 10,
assistido: false
},

{
id: 4,
titulo: "Rick and Morty",
tipo: "serie",
ano: 2013,
generos: ["Animação", "Comédia"],
nota: 9.8,
assistido: true
},

{
id: 5,
titulo: "Homem-Aranha",
tipo: "serie",
ano: 2026,
generos: ["Ficção", "Ação"],
nota: 9.9,
assistido: false
},

{
id: 6,
titulo: "Tropa de Elite",
tipo: "filme",
ano: 2025,
generos: ["Ação", "Drama Policial"],
nota: 8.7,
assistido: true
}

];

console.log(catalogo);

console.log("Titulo do primeiro item:");
console.log(catalogo[0].titulo);

console.log("Ano do ultimo titulo:");
console.log(catalogo[catalogo.length - 1].ano);

console.log("Segundo gênero do terceiro item:");

if (catalogo[2].generos.length > 1) {
    console.log(catalogo[2].generos[1]);
}
else {
    console.log("O terceiro item possui apenas um gênero!");
}

console.log("Lista de titulos:");

for (let i = 0; i < catalogo.length; i++) {
    console.log(catalogo[i].titulo);
}

let somaNotas = 0;
let quantidadeFilmes = 0;
let quantidadeSeries = 0;
let naoAssistidos = 0;

for (let i = 0; i < catalogo.length; i++) {

    somaNotas += catalogo[i].nota;

    if (catalogo[i].tipo === "filme") {
        quantidadeFilmes++;
    }

    if (catalogo[i].tipo === "serie") {
        quantidadeSeries++;
    }

    if (catalogo[i].assistido === false) {
        naoAssistidos++;
    }
}

let mediaNotas = somaNotas / catalogo.length;

console.log("Média geral das notas:");
console.log(mediaNotas.toFixed(2));

let notaAlta = catalogo.some(item => item.nota > 9);

let todosAssistidos = catalogo.every(item => item.assistido === true);

console.log("Existe item com nota maior que 9?");
console.log(notaAlta);

console.log("Todos os itens foram assistidos?");
console.log(todosAssistidos);

let ranking = [...catalogo];

ranking.sort((a, b) => b.nota - a.nota);

let top3 = ranking.slice(0, 3);

console.log("Top 3 maiores notas:");

for (let i = 0; i < top3.length; i++) {
    console.log(top3[i].titulo + " - Nota: " + top3[i].nota);
}

const output = document.getElementById("output");

output.innerHTML =
    "<h2>Resumo do Catálogo</h2>" +

    "<p><strong>Total de itens:</strong> " + catalogo.length + "</p>" +

    "<p><strong>Quantidade de filmes:</strong> " + quantidadeFilmes + "</p>" +

    "<p><strong>Quantidade de séries:</strong> " + quantidadeSeries + "</p>" +

    "<p><strong>Quantidade de não assistidos:</strong> " + naoAssistidos + "</p>" +

    "<p><strong>Média geral das notas:</strong> " + mediaNotas.toFixed(2) + "</p>" +

    "<h3>Top 3 maiores notas</h3>" +

    "<ol>" +
        "<li>" + top3[0].titulo + " - Nota " + top3[0].nota + "</li>" +
        "<li>" + top3[1].titulo + " - Nota " + top3[1].nota + "</li>" +
        "<li>" + top3[2].titulo + " - Nota " + top3[2].nota + "</li>" +
    "</ol>";