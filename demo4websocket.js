const ws = new WebSocket('ws://' + window.location.hostname + ':8080');

ws.addEventListener('open', ()=> {
    console.log('connecté au serveur WebSocket');
});

ws.addEventListener('close', ()=> {
    console.log('Déconnecté du serveur WebSocket')
});