const mongoose = require("mongoose");

// Définition du schéma pour les articles
const articleSchema = new mongoose.Schema({
    uid: {
        type: String,
        required: true,
        unique: true
    },
    title: {
        type: String,
        required: true
    },
    content: {
        type: String,
        required: true
    }, // Ajout du champ contenu
    author: {
        type: String,
        required: true
    }   // Ajout du champ auteur
});


const Article = mongoose.model('Article', articleSchema, "articles");

module.exports = Article;