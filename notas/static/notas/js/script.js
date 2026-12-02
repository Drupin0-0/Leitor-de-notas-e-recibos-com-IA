const form = document.getElementById("form-upload");
const botao = document.getElementById("btn-enviar");

if (form && botao) {
  form.addEventListener("submit", () => {
    botao.disabled = true;
    botao.textContent = "Processando nota...";
  });
}

const modal = document.getElementById("scanner-modal");
const botaoScanner = document.getElementById("btn-scaner");
const botaoFecharScanner = document.getElementById("btn-fechar-scanner");
const botaoTirarFoto = document.getElementById("btn-tirar-foto");
const botaoRepetirFoto = document.getElementById("btn-repetir-foto");
const botaoUsarFoto = document.getElementById("btn-usar-foto");
const video = document.getElementById("scanner-video");
const canvas = document.getElementById("scanner-canvas");
const preview = document.getElementById("scanner-preview");
const statusScanner = document.getElementById("scanner-status");
const campoArquivo = document.getElementById("id_arquivo");

let streamDaCamera = null;
let fotoAtual = null;

function mostrarStatus(mensagem) {
  if (statusScanner) {
    statusScanner.textContent = mensagem;
  }
}

function mostrarCamera() {
  video.hidden = false;
  preview.hidden = true;
  botaoTirarFoto.hidden = false;
  botaoRepetirFoto.hidden = true;
  botaoUsarFoto.hidden = true;
  fotoAtual = null;
}

function pararCamera() {
  if (streamDaCamera) {
    streamDaCamera.getTracks().forEach((track) => track.stop());
    streamDaCamera = null;
  }

  if (video) {
    video.srcObject = null;
  }
}

async function abrirCamera() {
  if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
    mostrarStatus("O scanner não é compatível com este navegador.");
    return;
  }

  try {
    mostrarStatus("Solicitando acesso à câmera...");
    streamDaCamera = await navigator.mediaDevices.getUserMedia({
      video: {
        facingMode: { ideal: "environment" },
        width: { ideal: 1920 },
        height: { ideal: 1080 },
      },
      audio: false,
    });

    video.srcObject = streamDaCamera;
    await video.play();
    mostrarStatus("Centralize a nota e tire a foto.");
  } catch (erro) {
    console.error(erro);
    mostrarStatus(
      "Não foi possível abrir a câmera. Permita o acesso e use HTTPS ou localhost."
    );
  }
}

async function tirarFoto() {
  if (!video || video.readyState < 2) {
    mostrarStatus("A câmera ainda está carregando.");
    return;
  }

  const largura = video.videoWidth;
  const altura = video.videoHeight;

  if (!largura || !altura) {
    mostrarStatus("Não foi possível capturar a imagem.");
    return;
  }

  canvas.width = largura;
  canvas.height = altura;
  canvas.getContext("2d").drawImage(video, 0, 0, largura, altura);

  fotoAtual = await new Promise((resolve) => {
    canvas.toBlob(resolve, "image/jpeg", 0.92);
  });

  if (!fotoAtual) {
    mostrarStatus("Não foi possível criar a foto.");
    return;
  }

  preview.src = URL.createObjectURL(fotoAtual);
  preview.hidden = false;
  video.hidden = true;
  botaoTirarFoto.hidden = true;
  botaoRepetirFoto.hidden = false;
  botaoUsarFoto.hidden = false;
  mostrarStatus("Confira a imagem antes de enviar.");
}

function colocarArquivoNoFormulario() {
  if (!campoArquivo || !fotoAtual) {
    mostrarStatus("Tire uma foto antes de continuar.");
    return;
  }

  const arquivo = new File([fotoAtual], "nota-escaneada.jpg", {
    type: "image/jpeg",
  });
  const arquivos = new DataTransfer();
  arquivos.items.add(arquivo);
  campoArquivo.files = arquivos.files;

  mostrarStatus("Foto adicionada ao formulário.");
  pararCamera();
  modal.close();
  form.requestSubmit();
}

if (botaoScanner && modal) {
  botaoScanner.addEventListener("click", async () => {
    mostrarCamera();
    modal.showModal();
    await abrirCamera();
  });
}

if (botaoFecharScanner && modal) {
  botaoFecharScanner.addEventListener("click", () => {
    pararCamera();
    modal.close();
  });
}

if (modal) {
  modal.addEventListener("cancel", () => {
    pararCamera();
  });
}

if (botaoTirarFoto) {
  botaoTirarFoto.addEventListener("click", tirarFoto);
}

if (botaoRepetirFoto) {
  botaoRepetirFoto.addEventListener("click", async () => {
    mostrarCamera();
    if (!streamDaCamera) {
      await abrirCamera();
    }
  });
}

if (botaoUsarFoto) {
  botaoUsarFoto.addEventListener("click", colocarArquivoNoFormulario);
}