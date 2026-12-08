
const appInfo = {
  version: "26.66",

  // ID do arquivo no Google Drive
  driveFileId: "1S0qTLEmY-iJDqRVVpJqLdF0w3aK3RNNk"
};

// Atualiza a versão
document.getElementById("version").textContent =
  appInfo.version;

// Atualiza o ano automaticamente
document.getElementById("year").textContent =
  new Date().getFullYear();

// Elementos da página
const downloadButton =
  document.getElementById("downloadButton");

const fileNote =
  document.getElementById("fileNote");

// Link direto de download do Google Drive
const downloadUrl =
  `https://drive.google.com/uc?export=download&id=${appInfo.driveFileId}`;

// Configura o botão
downloadButton.href = downloadUrl;

// Mensagem ao clicar
downloadButton.addEventListener("click", () => {
  fileNote.textContent =
    "Preparando seu download... Aguarde.";
});
