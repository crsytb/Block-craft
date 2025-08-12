const socket = io();
const form = document.getElementById('form');
const input = document.getElementById('input');
const messages = document.getElementById('messages');
const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');

// --- Gestion du Chat ---
form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (input.value) {
        socket.emit('chat message', input.value);
        input.value = '';
    }
});

socket.on('chat message', (msg) => {
    const item = document.createElement('li');
    item.textContent = msg;
    messages.appendChild(item);
    window.scrollTo(0, document.body.scrollHeight);
});

// --- Gestion du Jeu (déplacements) ---
let playerPosition = { x: 50, y: 50 };

function drawCharacter(x, y) {
    ctx.fillStyle = 'red';
    ctx.fillRect(x, y, 50, 50);
}

// Pour dessiner le personnage une première fois
drawCharacter(playerPosition.x, playerPosition.y);

// Plus tard, tu devras ajouter des événements pour les touches du clavier
// et envoyer ces mouvements au serveur.