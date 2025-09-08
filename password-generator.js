// Importer le package generate-password
const generator = require('generate-password');

// Fonction pour générer un mot de passe aléatoire
function generateRandomPassword() {
  const password = generator.generate({
    length: 12,       // longueur du mot de passe
    numbers: true,    // inclure des chiffres
    symbols: true,    // inclure des symboles
    uppercase: true,  // inclure des majuscules
    lowercase: true,  // inclure des minuscules
    strict: true      // au moins un caractère de chaque type
  });
  console.log('Mot de passe généré :', password);
}

// Appeler la fonction
generateRandomPassword();
