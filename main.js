const form = document.getElementById("form");
const tabela = document.getElementById("tabela");
const saldoEl = document.getElementById("saldo");
const botaoTema = document.getElementById("toggleTema");

// Carregar dados
let transacoes = JSON.parse(localStorage.getItem("transacoes")) || [];

// Tema salvo
if (localStorage.getItem("tema") === "dark") {
    document.body.classList.add("dark");
}

// Atualizar texto do botão
function atualizarTextoBotao() {
    if (document.body.classList.contains("dark")) {
        botaoTema.textContent = "☀️ Modo Claro";
    } else {
        botaoTema.textContent = "🌙 Modo Dark";
    }
}

atualizarTextoBotao();

// Alternar tema
botaoTema.addEventListener("click", () => {
    document.body.classList.toggle("dark");
    
    if (document.body.classList.contains("dark")) {
        localStorage.setItem("tema", "dark");
    } else {
        localStorage.setItem("tema", "light");
    }
    
    atualizarTextoBotao();
});

// Enviar formulário
form.addEventListener("submit", function(e) {
    e.preventDefault();
    
    const data = document.getElementById("data").value;
    const descricao = document.getElementById("descricao").value;
    const tipo = document.getElementById("tipo").value;
    const valor = parseFloat(document.getElementById("valor").value);
    
    // Validação
    if (isNaN(valor) || valor <= 0) {
        alert("Digite um valor válido!");
        return;
    }
    
    const transacao = {
        data,
        descricao,
        tipo,
        valor
    };
    
    transacoes.push(transacao);
    
    localStorage.setItem("transacoes", JSON.stringify(transacoes));
    
    atualizarTela();
    form.reset();
});

// Função deletar
function deletarTransacao(index) {
    if (confirm("Tem certeza que deseja deletar?")) {
        transacoes.splice(index, 1);
        localStorage.setItem("transacoes", JSON.stringify(transacoes));
        atualizarTela();
    }
}

// Atualizar tela
function atualizarTela() {
    tabela.innerHTML = "";
    let saldo = 0;
    
    transacoes.forEach((t, index) => {
        if (t.tipo === "entrada") {
            saldo += t.valor;
        } else {
            saldo -= t.valor;
        }
        
        const linha = document.createElement("tr");
        
        linha.innerHTML = `
      <td>${new Date(t.data).toLocaleDateString("pt-BR")}</td>
      <td>${t.descricao}</td>
      <td>${t.tipo === "entrada" ? "Entrada" : "Saída"}</td>
      <td>R$ ${t.valor.toFixed(2)}</td>
      <td>
        <button class="deletar" onclick="deletarTransacao(${index})">❌</button>
      </td>
    `;
        
        tabela.appendChild(linha);
    });
    
    saldoEl.textContent = saldo.toFixed(2);
    
    // Cor do saldo
    saldoEl.classList.remove("positivo", "negativo");
    
    if (saldo > 0) {
        saldoEl.classList.add("positivo");
    } else if (saldo < 0) {
        saldoEl.classList.add("negativo");
    }
}

// Inicializar
atualizarTela();