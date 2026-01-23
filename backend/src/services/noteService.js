const repo = require('../repositories/noteRepository');

module.exports = {
  create(noteData, tags, categories) {
    return repo.create(noteData, tags, categories);
  },
  list(archived) { return repo.list(archived); },
  get(id) { return repo.findById(id); },
  update(id, data, tags, categories) { return repo.update(id, data, tags, categories); },
  delete(id) { return repo.delete(id); },
  setArchive(id, archived) { return repo.setArchive(id, archived); },
  filterByTag(tagName, archived) { return repo.filterByTag(tagName, archived); },
  filterByCategory(categoryName, archived) { return repo.filterByCategory(categoryName, archived); }
};
