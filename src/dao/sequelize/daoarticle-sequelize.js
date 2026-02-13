const Article = require("./article-model");
const IDAOArticle = require("../idaoarticle");

class DaoarticleSequelize extends IDAOArticle {
    async insert(articleData) {
        return await Article.create(articleData);
    }

    async selectAll() {
        return await Article.findAll();
    }

    async selectById(uid) {
        return await Article.findByPk(uid);
    }

    async update(uid, data) {
        const article = await Article.findByPk(uid);
        if (article) {
            return await article.update(data);
        }
        return null;
    }

    async delete(uid) {
        const article = await Article.findByPk(uid);
        if (article) {
            await article.destroy();
            return article;
        }
        return null;
    }
}

module.exports = DaoarticleSequelize;