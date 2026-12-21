const { Note, Tag, Category } = require('../models');

// SQLite solo admite una escritura a la vez: crear en paralelo daba SQLITE_BUSY
async function findOrCreateAll(Model, names) {
  const items = [];
  for (const name of names) {
    const [item] = await Model.findOrCreate({ where: { name } });
    items.push(item);
  }
  return items;
}

module.exports = {
  async create(noteData, tagNames = [], categoryNames = []) {
    const note = await Note.create(noteData);
    if (tagNames && tagNames.length) {
      const tags = await findOrCreateAll(Tag, tagNames);
      await note.setTags(tags);
    }
    if (categoryNames && categoryNames.length) {
      const categories = await findOrCreateAll(Category, categoryNames);
      await note.setCategories(categories);
    }
    return this.findById(note.id);
  },

  findById(id) {
    return Note.findByPk(id, { include: [{ model: Tag, as: 'tags' }, { model: Category, as: 'categories' }] });
  },

  list(archived = false) {
    return Note.findAll({ where: { archived }, include: [{ model: Tag, as: 'tags' }, { model: Category, as: 'categories' }], order: [['id','DESC']] });
  },

  async update(id, data, tagNames, categoryNames) {
    const note = await Note.findByPk(id);
    if (!note) return null;
    await note.update(data);
    if (Array.isArray(tagNames)) {
      const tags = await findOrCreateAll(Tag, tagNames);
      await note.setTags(tags);
    }
    if (Array.isArray(categoryNames)) {
      const categories = await findOrCreateAll(Category, categoryNames);
      await note.setCategories(categories);
    }
    return this.findById(id);
  },

  async delete(id) {
    const note = await Note.findByPk(id);
    if (!note) return 0;
    await note.setTags([]);
    await note.setCategories([]);
    return note.destroy();
  },

  async setArchive(id, archived) {
    const note = await Note.findByPk(id);
    if (!note) return null;
    note.archived = archived;
    await note.save();
    return this.findById(id);
  },

  async filterByTag(tagName, archived = false) {
    const tag = await Tag.findOne({ where: { name: tagName }, include: [{ model: Note, as: 'notes', where: { archived } }] });
    if (!tag) return [];
    return tag.notes;
  },

  async filterByCategory(categoryName, archived = false) {
    const category = await Category.findOne({ where: { name: categoryName }, include: [{ model: Note, as: 'notes', where: { archived } }] });
    if (!category) return [];
    return category.notes;
  }
};
