// Importer le module fs
const fs = require('fs');

// Contenu à écrire
const content = 'Hello Node';

// Créer le fichier welcome.txt
fs.writeFile('welcome.txt', content, (err) => {
  if (err) {
    console.error('Erreur lors de la création du fichier :', err);
  } else {
    console.log('Fichier welcome.txt créé avec succès !');
  }
});
