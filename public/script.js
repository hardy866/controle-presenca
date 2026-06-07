async function adicionarPessoa() {

    const nome = document.getElementById("nome").value;
    const turno = document.getElementById("turno").value;

    if (!nome) return;

    const resposta = await fetch("/api/membros", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            nome,
            turno
        })
    });

    if (resposta.ok) {
        carregarMembros();
        document.getElementById("nome").value = "";
    }
}

async function carregarMembros() {

    const resposta = await fetch("/api/membros");
    const membros = await resposta.json();

    document.getElementById("listaMadrugada").innerHTML = "";
    document.getElementById("listaManha").innerHTML = "";

 document.getElementById("totalMembros").textContent =
    membros.length;  
 membros.forEach(membro => {

        const li = document.createElement("li");
        li.innerHTML =
    membro.nome +
    ' <button onclick="excluirMembro(' +
    membro.id +
    ')">🗑️</button>';

        if (membro.turno === "Madrugada") {
            document.getElementById("listaMadrugada").appendChild(li);
        }

        if (membro.turno === "Manha")
            document.getElementById("listaManha").appendChild(li);
        }
    });
}

carregarMembros();

async function adicionarAviso() {

    const texto =
        document.getElementById("avisoTexto").value;

    if (!texto) return;

    await fetch("/api/avisos", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            texto
        })
    });

    document.getElementById("avisoTexto").value = "";

    carregarAvisos();
}

async function carregarAvisos() {

    const resposta =
        await fetch("/api/avisos");

    const avisos =
        await resposta.json();

    document.getElementById("listaAvisos").innerHTML = "";

document.getElementById("totalAvisos").textContent =
    avisos.length;   
 avisos.forEach(aviso => {

        const li =
            document.createElement("li");

        li.innerHTML =
    aviso.texto +
    ' <button onclick="excluirAviso(' +
    aviso.id +
    ')">🗑️</button>';

        document
            .getElementById("listaAvisos")
            .appendChild(li);
    });
}

carregarAvisos();

async function adicionarMulta() {

    const nome =
        document.getElementById("multaNome").value;

    const motivo =
        document.getElementById("multaMotivo").value;

    const valor =
        document.getElementById("multaValor").value;

    if (!nome || !motivo || !valor) return;

    await fetch("/api/multas", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            nome,
            motivo,
            valor
        })
    });

    document.getElementById("multaNome").value = "";
    document.getElementById("multaMotivo").value = "";
    document.getElementById("multaValor").value = "";

    carregarMultas();
}

async function carregarMultas() {

    const resposta =
        await fetch("/api/multas");

    const multas =
        await resposta.json();

    document.getElementById("listaMultas").innerHTML = "";

document.getElementById("totalMultas").textContent =
    multas.length;   
 multas.forEach(multa => {

        const li = document.createElement("li");

        li.innerHTML =
    `${multa.nome} - R$ ${multa.valor} - ${multa.motivo} - ${multa.data}
    <button onclick="excluirMulta(${multa.id})">🗑️</button>`;

        document
            .getElementById("listaMultas")
            .appendChild(li);
    });
}

carregarMultas();

function atualizarRelogio() {

    const agora = new Date();

    document.getElementById("relogio").innerHTML =
        agora.toLocaleTimeString("pt-BR");
}

setInterval(atualizarRelogio, 1000);

atualizarRelogio();
async function excluirAviso(id) {

    await fetch("/api/avisos/" + id, {
        method: "DELETE"
    });

    carregarAvisos();
}
async function excluirMulta(id) {

    await fetch("/api/multas/" + id, {
        method: "DELETE"
    });

    carregarMultas();
}
async function excluirMembro(id) {

    await fetch("/api/membros/" + id, {
        method: "DELETE"
    });

    carregarMembros();
}
function logout() {

    localStorage.removeItem(
        "logado"
    );

    window.location.href =
        "/login.html";
}