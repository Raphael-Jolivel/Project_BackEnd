require('dotenv').config();

const express = require('express');
const cors = require('cors'); // Import du package CORS

// Initialiser l'application back
const app = express();


// Autoriser le CORS pour que le front Angular puisse appeler l'API
app.use(cors());

// Autoriser l'envoi de JSON dans le corps des requêtes
app.use(express.json());

if (process.env.BDD_MODE === "sequelize") {
    require("./dao/sequelize/connexion").connect_sequelize();
}
// MODE : Mongoose
else if (process.env.BDD_MODE === "mongodb") {
    require("./dao/mongoose/connexion").connect_mongoose();
}

const articleRoutes = require('./routes/article-routes');
app.use(articleRoutes);


// Démarrer le serveur avec le port 3000
app.listen(3000, () => {
    console.log("Le serveur a démarré sur http://localhost:3000");
});