module.exports = {


    getDAOArticle : () => {
        // Sélection du mode via le fichier .env

        // MODE : SEQUELIZE
        if (process.env.BDD_MODE === "sequelize") {
            const DAOArticleSequelize = require("./sequelize/daoarticle-sequelize");
            return new DAOArticleSequelize();
        }
        // MODE : Mongoose
        else if (process.env.BDD_MODE === "mongodb") {
            const DAOArticleMongoose = require("./mongoose/daoarticle-mongoose");
            return new DAOArticleMongoose();
        }
        // MODE : Mock
        else {
            const DAOArticleMock = require("./mock/daoarticle-mock");
            return new DAOArticleMock();
        }
    }
};