const express = require('express');
const http = require('http');
const socketIo = require('socket.io');

const app = express();
const server = http.createServer(app);
const io = socketIo(server);

// Sert les fichiers statiques du dossier 'public'
app.use(express.static('public'));

// Quand un joueur se connecte...
io.on('connection', (socket) => {
    console.log("Un joueur s'est connecté !");

    // Quand le joueur se déconnecte...
    socket.on('disconnect', () => {
        console.log("Un joueur s'est déconnecté.");
    });

    // Quand un joueur envoie un message dans le chat...
    socket.on('chat message', (msg) => {
        // ...on envoie ce message à tous les autres joueurs
        io.emit('chat message', msg);
    });
});

const PORT = process.env.PORT || 3000;
server.listen(PORT, () => {
    console.log(`Le serveur est en ligne sur http://localhost:${PORT}`);
});