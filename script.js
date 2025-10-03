document.getElementById('playBtn').addEventListener('click', () => {
  const name = document.getElementById('nameInput').value.trim() || 'Player';
  alert(`Starting game as "${name}" (demo).`);
});

document.getElementById('spectateBtn').addEventListener('click', () => {
  alert('Entering spectate mode (demo).');
});

document.getElementById('settingsBtn').addEventListener('click', () => {
  alert('Open settings (demo).');
});

document.getElementById('serverBtn').addEventListener('click', () => {
  const newServer = prompt('Enter server (EU / US / SA):', 'EU') || 'EU';
  document.getElementById('serverBtn').textContent = 'Server: ' + newServer.toUpperCase();
});

