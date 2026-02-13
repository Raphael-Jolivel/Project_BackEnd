const Article = require("../../models/article-model");
const IDAOArticle = require("../idaoarticle");

class DaoarticleMongoose extends IDAOArticle {
    async insert(articleData) {
        const newArticle = new Article(articleData);
        return await newArticle.save();
    }

    async selectAll() {
        return await Article.find();
    }

    async selectById(uid) {
        return await Article.findOne({ uid: uid });
    }

    async update(uid, data) {

        return await Article.findOneAndUpdate({ uid: uid }, data, { new: true });
    }

    async delete(uid) {
        return await Article.findOneAndDelete({ uid: uid });
    }
}

module.exports = DaoarticleMongoose;