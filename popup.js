document.addEventListener('DOMContentLoaded', () => {
  const btnLigar = document.getElementById('btnLigar');
  const btnDesligar = document.getElementById('btnDesligar');
  const statusText = document.getElementById('statusText');
  const statusDot = document.getElementById('statusDot');

  chrome.storage.local.get(['vanessaExtensaoAtiva'], (res) => {
    const ativa = res.vanessaExtensaoAtiva !== false;
    atualizarVisual(ativa);
  });

  btnLigar.addEventListener('click', () => mudarEstado(true));
  btnDesligar.addEventListener('click', () => mudarEstado(false));

  function mudarEstado(ativa) {
    chrome.storage.local.set({ vanessaExtensaoAtiva: ativa }, () => {
      atualizarVisual(ativa);
    });
  }

  function atualizarVisual(ativa) {
    if (ativa) {
      btnLigar.classList.add('active');
      btnDesligar.classList.remove('active');
      statusDot.className = 'status-dot active';
      statusText.textContent = 'Extensão ativa — painel injetado na página';
    } else {
      btnLigar.classList.remove('active');
      btnDesligar.classList.add('active');
      statusDot.className = 'status-dot inactive';
      statusText.textContent = 'Extensão desativada — página livre';
    }
  }
});
