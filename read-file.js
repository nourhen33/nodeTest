const fs = require('fs');
const fileName = 'hello.txt';

// Vérifie si le fichier existe
if (!fs.existsSync(fileName)) {
  fs.writeFileSync(fileName, 'Hello Node!');
  console.log('Fichier hello.txt créé automatiquement.');
}

// Lire le fichier
fs.readFile(fileName, 'utf8', (err, data) => {
  if (err) {
    console.error('Erreur lors de la lecture du fichier :', err);
  } else {
    console.log('Contenu de hello.txt :');
    console.log(data);
  }
});
