const { Note, Tag, Category } = require('../models');

module.exports = {
  async create(noteData, tagNames = [], categoryNames = []) {
    const note = await Note.create(noteData);
    if (tagNames && tagNames.length) {
      const tags = await Promise.all(tagNames.map(async name => {
        const [tag] = await Tag.findOrCreate({ where: { name } });
        return tag;
      }));
      await note.setTags(tags);
    }
    if (categoryNames && categoryNames.length) {
      const categories = await Promise.all(categoryNames.map(async name => {
        const [category] = await Category.findOrCreate({ where: { name } });
        return category;
      }));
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
      const tags = await Promise.all(tagNames.map(async name => {
        const [tag] = await Tag.findOrCreate({ where: { name } });
        return tag;
      }));
      await note.setTags(tags);
    }
    if (Array.isArray(categoryNames)) {
      const categories = await Promise.all(categoryNames.map(async name => {
        const [category] = await Category.findOrCreate({ where: { name } });
        return category;
      }));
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
