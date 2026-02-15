// 1. Minha lista, minha "base de dados"
let roteiros = [
    { titulo: "Se você tomar banho gelado todos os dias", status: "postado" },
    { titulo: "E se você comer carne crua todos os dias", status: "pendente" },
    { titulo: "Se você nunca dormisse", status: "postado" },
    { titulo: "Se você nunca escovasse os dentes", status: "pendente" },
];

// 2. Função para listar os roteiros
function listarRoteiros() {
    console.log("--Lista de Produção do canal Shorts Sr. Osso--");
    for ( let i = 0; i < roteiros.length; i++) {
        console.log(roteiros[i].titulo + " - " + roteiros[i].status);
    }

}
// 3. Função para contar quantos vídeos faltam postar (Usando IF e CONTADOR)
function listarPendentes() {
    let contador = 0;
    for ( let i = 0; i < roteiros.length; i++) {
        if (roteiros[i].status !== "postado") {
            contador++;
        }
    } console.log("Faltam " + contador + " vídeos para postar.");
    console.log(" --Lista de Roteiros Pendentes--", roteiros.filter(roteiro => roteiro.status === "pendente"));
}
listarRoteiros();
listarPendentes();