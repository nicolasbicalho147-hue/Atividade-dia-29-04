mostrarFila();

function pegarPacientes() {
  let pacientes = localStorage.getItem("pacientesUPA"); 

  if (pacientes === null) {
    return [];
  } else {
    return JSON.parse(pacientes); 
  }
}

function salvarNoLocalStorage(pacientes) {
  localStorage.setItem("pacientesUPA", JSON.stringify(pacientes));
}

function salvarPaciente() {
  let nome = document.getElementById("nome").value;
  let idade = document.getElementById("idade").value;
  let sintoma = document.getElementById("sintoma").value;
  let prioridade = document.getElementById("prioridade").value;
  let indice = document.getElementById("indice").value;

  if (nome === "" || idade === "" || sintoma === "") {
    alert("Preencha todos os campos!");
    return;
  }

  let pacientes = pegarPacientes();

  let paciente = {
    nome: nome,
    idade: idade,
    sintoma: sintoma,
    prioridade: parseInt(prioridade), 
    chegada: new Date().toLocaleTimeString()
  };

  if (indice === "") {
    pacientes.push(paciente);
  } else {
    pacientes[indice] = paciente;
    document.getElementById("indice").value = "";
  }

  salvarNoLocalStorage(pacientes);
  limparCampos();
  mostrarFila();
}

function mostrarFila() {
  let pacientes = pegarPacientes();
  let lista = document.getElementById("listaFila");
  let contador = document.getElementById("contador");

  lista.innerHTML = "";

  pacientes.sort((a, b) => a.prioridade - b.prioridade);

  contador.innerText = `Pacientes na fila: ${pacientes.length}`;

  if (pacientes.length === 0) {
    lista.innerHTML = "<p>Nenhum paciente aguardando.</p>";
    return;
  }

  for (let i = 0; i < pacientes.length; i++) {
   
    lista.innerHTML += `
      <div class="paciente prioridade-${pacientes[i].prioridade}">
        <p><strong>Nome:</strong> ${pacientes[i].nome} (${pacientes[i].idade} anos)</p>
        <p><strong>Sintoma:</strong> ${pacientes[i].sintoma}</p>
        <p><small>Horário: ${pacientes[i].chegada}</small></p>

        <button class="editar" onclick="editarPaciente(${i})">Editar</button>
        <button class="remover" onclick="removerPaciente(${i})">Remover</button>
      </div>
    `;
  }
}

function chamarProximo() {
  let pacientes = pegarPacientes();
  pacientes.sort((a, b) => a.prioridade - b.prioridade);

  if (pacientes.length > 0) {
    alert("Chamando paciente: " + pacientes[0].nome);
    pacientes.shift(); 
    salvarNoLocalStorage(pacientes);
    mostrarFila();
  }
}


function limparTudo() {
    if(confirm("Deseja apagar toda a fila?")) { 
        localStorage.removeItem("pacientesUPA"); 
        mostrarFila();
    }
}

function editarPaciente(posicao) {
  let pacientes = pegarPacientes();
  pacientes.sort((a, b) => a.prioridade - b.prioridade);

  document.getElementById("nome").value = pacientes[posicao].nome;
  document.getElementById("idade").value = pacientes[posicao].idade;
  document.getElementById("sintoma").value = pacientes[posicao].sintoma;
  document.getElementById("prioridade").value = pacientes[posicao].prioridade;
  document.getElementById("indice").value = posicao;
}

function removerPaciente(posicao) {
  let pacientes = pegarPacientes();
  pacientes.sort((a, b) => a.prioridade - b.prioridade);

  if (confirm("Deseja remover este paciente?")) {
    pacientes.splice(posicao, 1);
    salvarNoLocalStorage(pacientes);
    mostrarFila();
  }
}

function limparCampos() {
  document.getElementById("nome").value = "";
  document.getElementById("idade").value = "";
  document.getElementById("sintoma").value = "";
  document.getElementById("indice").value = "";
}