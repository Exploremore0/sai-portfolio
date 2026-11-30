const modeToggle = document.querySelector('#modeToggle');
const modeLabel = document.querySelector('#modeLabel');
const signalButton = document.querySelector('#signalButton');
const signalMessage = document.querySelector('#signalMessage');

modeToggle.addEventListener('click', () => {
  const lightsOn = document.body.classList.toggle('lights-on');
  modeToggle.setAttribute('aria-pressed', String(lightsOn));
  modeLabel.textContent = lightsOn ? 'Lights on' : 'Lights out';
});

signalButton.addEventListener('click', () => {
  const isOpen = signalButton.getAttribute('aria-expanded') === 'true';
  signalButton.setAttribute('aria-expanded', String(!isOpen));
  signalMessage.classList.toggle('show', !isOpen);
  signalButton.textContent = isOpen ? 'FLIP THE SIGNAL ↗' : 'SIGNAL RECEIVED ✓';
  if (!isOpen) {
    window.setTimeout(() => {
      signalMessage.classList.remove('show');
      signalButton.setAttribute('aria-expanded', 'false');
      signalButton.textContent = 'FLIP THE SIGNAL ↗';
    }, 4200);
  }
});
