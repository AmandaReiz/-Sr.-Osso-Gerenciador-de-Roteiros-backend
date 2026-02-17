let roteiros = [
    { titulo: "E se você comer carne crua todos os dias", status: "trabalhando", progresso: 4 }, 
    { titulo: "E se você fosse criado por homo sapiens", status: "trabalhando", progresso: 2 }, 
    { titulo: "Se você nunca escovasse os dentes", status: "pendente", progresso: 0 },
];


const etapasChecklist = [
    "1. gerar tema",
    "2. gerar falas e cenas",
    "3. gerar prompt IA vídeo",
    "4. VoiceOver e edição final",
];

console.log("-- Lista de Roteiros Pendentes --");
console.log("--Lista de Roteiros Pendentes--", roteiros.filter(roteiro => roteiro.status === "pendente"));

console.log("\n-- Detalhamento dos que estão em Produção --");

function verProgresso() {
    let emAndamento = roteiros.filter(r => r.status === "trabalhando");

    emAndamento.forEach(roteiro => {
        console.log(`\n🎬 VÍDEO: ${roteiro.titulo}`);
        
        
        for (let i = 0; i < etapasChecklist.length; i++) {
            let numeroEtapa = i + 1; 

            if (numeroEtapa < roteiro.progresso) {
                console.log(`  [✅] ${etapasChecklist[i]}`);
            } else if (numeroEtapa === roteiro.progresso) {
                console.log(`  [🚀] AGORA: ${etapasChecklist[i]}`);
            } else {
                console.log(`  [  ] ${etapasChecklist[i]}`);
            }
        }
    });
}
verProgresso();