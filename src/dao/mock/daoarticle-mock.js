const IDAOArticle = require("../idaoarticle");

// Test de BDD
let ARTICLES = [
    { uid: "1", title: "Premier Article", content: "Contenu du 1", author: "Admin" },
    { uid: "2", title: "Deuxième Article", content: "Contenu du 2", author: "User" }
];

class DaoarticleMock extends IDAOArticle {
    async insert(article) {
        ARTICLES.push(article);
        return article;
    }

    async selectAll() {
        return ARTICLES;
    }

    async selectById(uid) {
        return ARTICLES.find(a => a.uid === uid);
    }

    async update(uid, data) {
        const index = ARTICLES.findIndex(a => a.uid === uid);
        if (index !== -1) {
            ARTICLES[index] = { ...ARTICLES[index], ...data };
            return ARTICLES[index];
        }
        return null;
    }

    async delete(uid) {
        const index = ARTICLES.findIndex(a => a.uid === uid);
        if (index !== -1) {
            const deleted = ARTICLES.splice(index, 1);
            return deleted[0];
        }
        return null;
    }
}

module.exports = DaoarticleMock;