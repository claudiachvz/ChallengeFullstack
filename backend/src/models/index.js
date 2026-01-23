const { Sequelize } = require('sequelize');
const path = require('path');

const sequelize = new Sequelize({
  dialect: 'sqlite',
  storage: path.join(__dirname, '../../data/database.sqlite'),
  logging: false,
});

const Note = require('./note')(sequelize);
const Tag = require('./tag')(sequelize);
const Category = require('./category')(sequelize);

Note.belongsToMany(Tag, { through: 'NoteTags', as: 'tags' });
Tag.belongsToMany(Note, { through: 'NoteTags', as: 'notes' });

Note.belongsToMany(Category, { through: 'NoteCategories', as: 'categories' });
Category.belongsToMany(Note, { through: 'NoteCategories', as: 'notes' });

module.exports = { sequelize, Note, Tag, Category };
