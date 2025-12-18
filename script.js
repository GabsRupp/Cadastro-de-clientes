const lista = document.getElementById("listaCadastros");
const btnSalvar = document.getElementById("salvar");

// Carregar clientes ao abrir a página
document.addEventListener("DOMContentLoaded", listarClientes);

// Salvar cliente
btnSalvar.addEventListener("click", function (e) {
    e.preventDefault();
    const nome = document.getElementById("nome").value;
    const email = document.getElementById("email").value;
    if (!nome || !email) {
        alert("Preencha nome e e-mail");
        return;
    }
    const clientes = obterClientes();
    clientes.push({
        id: Date.now(), // id único
        nome,
        email
    });
    localStorage.setItem("clientes", JSON.stringify(clientes));
    document.querySelector("form").reset();
    listarClientes();
});

// Função para listar clientes
function listarClientes() {
    lista.innerHTML = "";
    const clientes = obterClientes();
    clientes.forEach(cliente => {
        const li = document.createElement("li");
        li.innerHTML = `
            <div class="dados">
                <span class="nome">${cliente.nome}</span>
                <span class="email">${cliente.email}</span>
            </div>
            <button onclick="excluirCliente(${cliente.id})">x</button>
        `;
        lista.appendChild(li);
    });
}

// Excluir cliente
function excluirCliente(id) {
    let clientes = obterClientes();
    clientes = clientes.filter(cliente => cliente.id !== id);
    localStorage.setItem("clientes", JSON.stringify(clientes));
    listarClientes();
}

// Obter clientes do localStorage
function obterClientes() {
    return JSON.parse(localStorage.getItem("clientes")) || [];
}
