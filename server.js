// Importer le module http
const http = require('http');

// Créer le serveur
const server = http.createServer((req, res) => {
  res.statusCode = 200; // Code de succès
  res.setHeader('Content-Type', 'text/plain'); // Type de contenu
  res.end('<h1>Bonjour Node !!!!</h1>\n'); // Réponse envoyée au client
});

// Démarrer le serveur sur le port 3000
server.listen(3000, () => {
  console.log('Serveur démarré sur http://localhost:3000');
});
