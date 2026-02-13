class IDAOArticle {
    // Insérer un nouvel article
    async insert(article) {
        throw new Error("Méthode insert(article) non implémentée");
    }

    // Récupérer tous les articles
    async selectAll() {
        throw new Error("Méthode selectAll() non implémentée");
    }

    // Récupérer un article spécifique par son identifiant unique
    async selectById(uid) {
        throw new Error("Méthode selectById(uid) non implémentée");
    }

    // Mettre à jour un article existant
    async update(uid, data) {
        throw new Error("Méthode update(uid, data) non implémentée");
    }

    // Supprimer un article
    async delete(uid) {
        throw new Error("Méthode delete(uid) non implémentée");
    }
}

module.exports = IDAOArticle;