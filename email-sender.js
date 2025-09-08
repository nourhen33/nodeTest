// Importer nodemailer
const nodemailer = require('nodemailer');

// Créer un transporteur SMTP
let transporter = nodemailer.createTransport({
  service: 'gmail',
 auth: {
    user: 'brabranourhen70@gmail.com',
    pass: ''
}
});

// Options de l’email
let mailOptions = {
  from: 'brabranourhen70@gmail.com',       // expéditeur
  to: 'brabra3nourhen@gmail.com',         // destinataire 
  subject: 'Test Email Node.js',       // objet
  text: 'Bonjour ! Ceci est un email envoyé depuis Node.js' // contenu
};

// Envoyer l’email
transporter.sendMail(mailOptions, function(error, info){
  if (error) {
    console.log('Erreur :', error);
  } else {
    console.log('Email envoyé : ' + info.response);
  }
});
