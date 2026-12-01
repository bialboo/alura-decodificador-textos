const divResultadoDireita = document.querySelector(".resultado-texto");
const inputText = document.querySelector(".input-text");
const alertText = document.querySelector(".info");
const defaultPlaceholder = "Digite seu texto aqui...";

const htmlNaoValido = `
  <h3>Mensagem inválida</h3>
  <p>Use apenas letras minúsculas, sem acentos ou caracteres especiais.</p>
`;

const bttCopiar = `
  <div class="btt-acao-texto">
    <button class="btt-copiar" type="button" onclick="copiar()">Copiar texto</button>
  </div>
`;

function animarCard() {
  divResultadoDireita.style.animation = "none";
  divResultadoDireita.offsetHeight; // Força o reflow para reiniciar a animação
  divResultadoDireita.style.animation = "fadeIn 0.3s ease";
}

function validarTexto(texto) {
  return /^[a-z\s]+$/.test(texto) && texto.trim().length > 0;
}

function escreverLadoDireito(texto) {
  divResultadoDireita.classList.add("com-mensagem");
  divResultadoDireita.innerHTML = `
    <p class="mensagem">${texto}</p>
    ${bttCopiar}
  `;
  animarCard();
  inputText.value = "";
  inputText.placeholder = defaultPlaceholder;
}

function exibirErro() {
  divResultadoDireita.classList.remove("com-mensagem");
  alertText.classList.add("alert");
  divResultadoDireita.innerHTML = htmlNaoValido;
  animarCard();
}

function criptografar() {
  const mensagem = inputText.value;

  if (validarTexto(mensagem)) {
    const mensagemCriptografada = mensagem
      .replaceAll("e", "enter")
      .replaceAll("i", "imes")
      .replaceAll("a", "ai")
      .replaceAll("o", "ober")
      .replaceAll("u", "ufat");

    alertText.classList.remove("alert");
    escreverLadoDireito(mensagemCriptografada);
  } else {
    exibirErro();
  }
}

function descriptografar() {
  const textoEsquerda = inputText.value;

  if (validarTexto(textoEsquerda)) {
    const mensagemDescriptografada = textoEsquerda
      .replaceAll("enter", "e")
      .replaceAll("imes", "i")
      .replaceAll("ai", "a")
      .replaceAll("ober", "o")
      .replaceAll("ufat", "u");

    alertText.classList.remove("alert");
    escreverLadoDireito(mensagemDescriptografada);
  } else {
    exibirErro();
  }
}

function copiar() {
  const textoResultado = document.querySelector(".mensagem").innerText;
  const botaoCopiar = document.querySelector(".btt-copiar");

  navigator.clipboard.writeText(textoResultado).then(() => {
    botaoCopiar.innerText = "Copiado!";
    botaoCopiar.style.backgroundColor = "#3d7a57";
    setTimeout(() => {
      botaoCopiar.innerText = "Copiar texto";
      botaoCopiar.style.backgroundColor = "";
    }, 2000);
  });
}