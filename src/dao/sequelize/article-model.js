const { DataTypes } = require('sequelize');
const sequelize = require('./database');

const Article = sequelize.define('Article', {
    uid: {
        type: DataTypes.STRING,
        field: 'id',
        primaryKey: true
    },
    title: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    content: {
        type: DataTypes.TEXT,
        allowNull: false,
    },
    author: {
        type: DataTypes.STRING,
        allowNull: false,
    }
}, {
    tableName: 'articles',
    timestamps: false
});

module.exports = Article;