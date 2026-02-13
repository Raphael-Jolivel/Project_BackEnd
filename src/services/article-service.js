const { logger } = require("../logger");
const { makeService } = require("./service-helper");
const { v4: uuidv4 } = require('uuid');
// Import DAOFactory pour récupérer notre dao de manière abstraite
const DAOFactory = require("../dao/dao-factory");

module.exports = {

    // Récupérer tous les articles
    getAll: async () => {
        const dao = DAOFactory.getDAOArticle();
        const articles = await dao.selectAll();

        // Ajout du log winston
        logger.info(`Récupération de tous les articles - Quantité : ${articles.length}`);

        return makeService("200", "La liste des articles a été récupérée avec succès", articles);
    },

    // Récuperer un article avec son uid
    getOneById: async (uid) => {
        const dao = DAOFactory.getDAOArticle();
        const article = await dao.selectById(uid);

        if (!article) {
            logger.warn(`Échec de récupération : Article introuvable - UID: ${uid}`);
            return makeService("404", "Article introuvable", null);
        }

        logger.info(`Article récupéré avec succès - UID: ${uid}`);
        return makeService("200", "L'article a été récupéré avec succès", article);
    },

    // Créer un article
    createArticle: async (articleData) => {
        const dao = DAOFactory.getDAOArticle();

        // Génération de l'UID et préparation de l'objet
        const newArticle = {
            uid: uuidv4(),
            title: articleData.title || "Titre par défaut",
            content: articleData.content || "Contenu vide",
            author: articleData.author || "Anonyme"
        };

        const savedArticle = await dao.insert(newArticle);

        // Log de création
        logger.info(`Nouvel article créé - UID: ${newArticle.uid} | Titre: ${newArticle.title}`);

        return makeService("200", "L'article a été créé avec succès", savedArticle);
    },

    // Mettre à jour
    updateArticle: async (uid, updateData) => {
        const dao = DAOFactory.getDAOArticle();
        const updatedArticle = await dao.update(uid, updateData);

        if (!updatedArticle) {
            logger.warn(`Échec de mise à jour : Article introuvable - UID: ${uid}`);
            return makeService("404", "Impossible de modifier : article introuvable", null);
        }

        logger.info(`Article mis à jour avec succès - UID: ${uid}`);
        return makeService("200", "L'article a été mis à jour avec succès", updatedArticle);
    },

    // Supprimer
    deleteArticle: async (uid) => {
        const dao = DAOFactory.getDAOArticle();
        const deletedArticle = await dao.delete(uid);

        if (!deletedArticle) {
            logger.warn(`Échec de suppression : Article introuvable - UID: ${uid}`);
            return makeService("404", "Impossible de supprimer : article introuvable", null);
        }

        logger.info(`Article supprimé avec succès - UID: ${uid}`);
        return makeService("200", "L'article a été supprimé avec succès", deletedArticle);
    }
};