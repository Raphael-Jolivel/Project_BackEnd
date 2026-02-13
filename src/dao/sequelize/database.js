const { Sequelize } = require('sequelize')
const sequelize = new Sequelize(
    'db_demo',
    'root',
    'Jesuis67!',
    {
        host: 'localhost',
        dialect: 'mysql'
    }
)
module.exports = sequelize