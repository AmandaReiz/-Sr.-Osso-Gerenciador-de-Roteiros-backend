let roteiros = JSON.parse(localStorage.getItem('roteiros_sr_osso')) || [
    { titulo: "E se você comer carne crua todos os dias", status: "trabalhando", progresso: 4 }, 
    { titulo: "Se você nunca escovasse os dentes", status: "pendente", progresso: 0 },
];

const etapasChecklist = ["gerar tema", "gerar falas e cenas", "gerar prompt IA vídeo", "VoiceOver e edição final"];

function salvar() { localStorage.setItem('roteiros_sr_osso', JSON.stringify(roteiros)); }

function renderizarRoteiros() {
    const container = document.getElementById("container-roteiros");
    container.innerHTML = ""; 
    roteiros.forEach((roteiro, index) => {
        const card = document.createElement("div");
        card.className = "card";
        const porc = (roteiro.progresso / 4) * 100;
        card.innerHTML = `
            <button class="btn-excluir" onclick="excluir(${index})" title="Excluir Roteiro">
                <i class="fas fa-trash"></i>
            </button>
            <h2 class="card-titulo">${roteiro.titulo}</h2>
            <div class="barra-container"><div class="barra-preenchimento" style="width: ${porc}%"></div></div>
            <ul class="checklist">
                ${etapasChecklist.map((e, i) => {
                    const n = i + 1;
                    if (n < roteiro.progresso) return `<li class="concluida"><i class="fas fa-check-circle"></i> ${e}</li>`;
                    if (n === roteiro.progresso) return `<li class="atual"><i class="fas fa-rocket"></i> ${e}</li>`;
                    return `<li><i class="far fa-circle"></i> ${e}</li>`;
                }).join('')}
            </ul>
            <button onclick="avancar(${index})" class="btn-proximo">
                ${roteiro.progresso >= 4 ? 'Concluído' : 'Próxima Etapa'}
            </button>`;
        container.appendChild(card);
    });
}

document.getElementById("btn-adicionar").addEventListener("click", () => {
    const input = document.getElementById("input-titulo");
    if (input.value.trim()) {
        roteiros.push({ titulo: input.value, status: "pendente", progresso: 0 });
        input.value = ""; salvar(); renderizarRoteiros();
    }
});

function avancar(index) {
    if (roteiros[index].progresso < 4) { 
        roteiros[index].progresso++; 
        salvar(); 
    }
    renderizarRoteiros();
}

function excluir(index) {
    
        roteiros.splice(index, 1);
        salvar(); 
        renderizarRoteiros();
    
}

document.getElementById("btn-exportar").addEventListener("click", () => {
    const blob = new Blob([JSON.stringify(roteiros, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url; a.download = "backup_sr_osso.json"; a.click();
});

document.getElementById("input-importar").addEventListener("change", (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (e) => {
        try {
            roteiros = JSON.parse(e.target.result);
            salvar(); renderizarRoteiros();
        } catch(err) { alert("Arquivo inválido!"); }
    };
    reader.readAsText(file);
});

renderizarRoteiros();