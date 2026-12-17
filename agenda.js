// ---------- Dados ----------
var atividades = [
  { id: 1, disciplina: "Matemática", atividade: "", data: "2026-12-18", prioridade: "Alta", concluida: false },
  { id: 2, disciplina: "banco de dados", atividade: "modelo relacional", data: "2026-12-20", prioridade: "Média", concluida: false },
  { id: 3, disciplina: "estrutura de dados", atividade: "array dinâmico", data: "2026-15-12", prioridade: "Baixa", concluida: true }
];

var proximoId = 4;
var idParaExcluir = null;

// ---------- Elementos ----------
var formulario = document.querySelector("#formulario");
var campoDisciplina = document.querySelector("#disciplina");
var campoAtividade = document.querySelector("#atividade");
var campoData = document.querySelector("#data");
var campoPrioridade = document.querySelector("#prioridade");
var campoBusca = document.querySelector("#busca");
var filtroPrioridade = document.querySelector("#filtro-prioridade");
var lista = document.querySelector("#lista");
var mensagemVazia = document.querySelector("#mensagem-vazia");
var modalElemento = document.querySelector("#modal-excluir");
var modalExcluir = new bootstrap.Modal(modalElemento);

// ---------- Funções ----------
function formatarData(dataIso) {
  var partes = dataIso.split("-");
  return partes[2] + "/" + partes[1] + "/" + partes[0];
}

function limparErros() {
  var erros = document.querySelectorAll("#formulario small");
  for (var i = 0; i < erros.length; i++) {
    erros[i].textContent = "";
  }
}

function validarFormulario() {
  var valido = true;
  var disciplina = campoDisciplina.value.trim();
  var atividade = campoAtividade.value.trim();
  limparErros();

  if (disciplina === "") {
    document.querySelector("#erro-disciplina").textContent = "Informe a disciplina.";
    valido = false;
  } else if (disciplina.length < 3) {
    document.querySelector("#erro-disciplina").textContent = "A disciplina precisa ter pelo menos 3 caracteres.";
    valido = false;
  }

  if (atividade === "") {
    document.querySelector("#erro-atividade").textContent = "Informe a atividade.";
    valido = false;
  } else if (atividade.length < 3) {
    document.querySelector("#erro-atividade").textContent = "A atividade precisa ter pelo menos 3 caracteres.";
    valido = false;
  }

  if (campoData.value === "") {
    document.querySelector("#erro-data").textContent = "Informe a data de entrega.";
    valido = false;
  }

  if (campoPrioridade.value === "") {
    document.querySelector("#erro-prioridade").textContent = "Selecione a prioridade.";
    valido = false;
  }

  return valido;
}

function mostrarAlerta() {
  var alerta = document.createElement("div");
  alerta.className = "alert alert-success alert-dismissible fade show";
  alerta.setAttribute("role", "alert");
  alerta.textContent = "Atividade cadastrada com sucesso!";

  var fechar = document.createElement("button");
  fechar.type = "button";
  fechar.className = "btn-close";
  fechar.setAttribute("data-bs-dismiss", "alert");
  fechar.setAttribute("aria-label", "Fechar");
  alerta.appendChild(fechar);

  var area = document.querySelector("#alerta");
  area.innerHTML = "";
  area.appendChild(alerta);
}

function cadastrarAtividade(evento) {
  evento.preventDefault();
  if (!validarFormulario()) {
    return; // mantém o que foi digitado
  }

  atividades.push({
    id: proximoId,
    disciplina: campoDisciplina.value.trim(),
    atividade: campoAtividade.value.trim(),
    data: campoData.value,
    prioridade: campoPrioridade.value,
    concluida: false
  });
  proximoId++;

  formulario.reset();
  limparErros();
  mostrarAlerta();
  renderizar();
}

function alternarConclusao(id) {
  for (var i = 0; i < atividades.length; i++) {
    if (atividades[i].id === id) {
      atividades[i].concluida = !atividades[i].concluida;
    }
  }
  renderizar();
}

function abrirModalExcluir(id) {
  idParaExcluir = id;
  for (var i = 0; i < atividades.length; i++) {
    if (atividades[i].id === id) {
      document.querySelector("#modal-texto").textContent =
        "Deseja realmente excluir a atividade \"" + atividades[i].atividade + "\"?";
    }
  }
  modalExcluir.show();
}

function confirmarExclusao() {
  atividades = atividades.filter(function (item) {
    return item.id !== idParaExcluir;
  });
  idParaExcluir = null;
  modalExcluir.hide();
  renderizar();
}

function filtrarAtividades() {
  var texto = campoBusca.value.trim().toLowerCase();
  var prioridade = filtroPrioridade.value;

  return atividades.filter(function (item) {
    var combinaTexto = item.disciplina.toLowerCase().includes(texto) ||
                       item.atividade.toLowerCase().includes(texto);
    var combinaPrioridade = prioridade === "" || item.prioridade === prioridade;
    return combinaTexto && combinaPrioridade;
  });
}

function criarCard(item) {
  var coluna = document.createElement("div");
  coluna.className = "col-12 col-md-6 col-lg-4";

  var card = document.createElement("div");
  card.className = "card card-atividade h-100";
  if (item.concluida) {
    card.classList.add("concluida");
  }

  var corpo = document.createElement("div");
  corpo.className = "card-body d-flex flex-column";

  var titulo = document.createElement("h5");
  titulo.className = "card-title texto-atividade";
  titulo.textContent = item.disciplina;

  var descricao = document.createElement("p");
  descricao.className = "card-text texto-atividade mb-1";
  descricao.textContent = item.atividade;

  var data = document.createElement("p");
  data.className = "card-text small mb-1";
  data.textContent = "Entrega: " + formatarData(item.data);

  var prioridade = document.createElement("p");
  prioridade.className = "card-text small mb-3";
  prioridade.textContent = "Prioridade: " + item.prioridade;

  var botoes = document.createElement("div");
  botoes.className = "d-flex gap-2 mt-auto";

  var btnConcluir = document.createElement("button");
  btnConcluir.type = "button";
  btnConcluir.className = "btn btn-sm btn-success";
  btnConcluir.textContent = item.concluida ? "Reabrir" : "Concluir";
  btnConcluir.addEventListener("click", function () {
    alternarConclusao(item.id);
  });

  var btnExcluir = document.createElement("button");
  btnExcluir.type = "button";
  btnExcluir.className = "btn btn-sm btn-outline-danger";
  btnExcluir.textContent = "Excluir";
  btnExcluir.addEventListener("click", function () {
    abrirModalExcluir(item.id);
  });

  botoes.appendChild(btnConcluir);
  botoes.appendChild(btnExcluir);

  corpo.appendChild(titulo);
  corpo.appendChild(descricao);
  corpo.appendChild(data);
  corpo.appendChild(prioridade);
  corpo.appendChild(botoes);
  card.appendChild(corpo);
  coluna.appendChild(card);
  return coluna;
}

function atualizarContadores() {
  var concluidas = atividades.filter(function (item) { return item.concluida; }).length;
  document.querySelector("#contador-total").textContent = atividades.length;
  document.querySelector("#contador-concluidas").textContent = concluidas;
  document.querySelector("#contador-pendentes").textContent = atividades.length - concluidas;
}

function renderizar() {
  var visiveis = filtrarAtividades();
  lista.innerHTML = "";

  for (var i = 0; i < visiveis.length; i++) {
    lista.appendChild(criarCard(visiveis[i]));
  }

  if (visiveis.length === 0) {
    mensagemVazia.classList.remove("d-none");
  } else {
    mensagemVazia.classList.add("d-none");
  }

  atualizarContadores();
}

// ---------- Eventos ----------
formulario.addEventListener("submit", cadastrarAtividade);
campoBusca.addEventListener("input", renderizar);
filtroPrioridade.addEventListener("change", renderizar);
document.querySelector("#btn-confirmar-exclusao").addEventListener("click", confirmarExclusao);

renderizar();
