const express = require('express');
const router = express.Router();
const service = require('../services/noteService');

router.get('/', async (req, res) => {
  const archived = req.query.archived === 'true';
  const tag = req.query.tag;
  const category = req.query.category;
  try {
    if (tag) {
      const notes = await service.filterByTag(tag, archived);
      return res.json(notes);
    }
    if (category) {
      const notes = await service.filterByCategory(category, archived);
      return res.json(notes);
    }
    const notes = await service.list(archived);
    res.json(notes);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'server error' });
  }
});

router.post('/', async (req, res) => {
  const { title, content, tags, categories } = req.body;
  if (!title) return res.status(400).json({ error: 'title required' });
  try {
    const note = await service.create({ title, content }, tags || [], categories || []);
    res.status(201).json(note);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'server error' });
  }
});

router.get('/:id', async (req, res) => {
  const note = await service.get(req.params.id);
  if (!note) return res.status(404).json({ error: 'not found' });
  res.json(note);
});

router.put('/:id', async (req, res) => {
  const { title, content, tags, categories } = req.body;
  try {
    const note = await service.update(req.params.id, { title, content }, tags, categories);
    if (!note) return res.status(404).json({ error: 'not found' });
    res.json(note);
  } catch (err) { console.error(err); res.status(500).json({ error: 'server error' }); }
});

router.delete('/:id', async (req, res) => {
  await service.delete(req.params.id);
  res.status(204).end();
});

router.patch('/:id/archive', async (req, res) => {
  const { archived } = req.body;
  try {
    const note = await service.setArchive(req.params.id, !!archived);
    if (!note) return res.status(404).json({ error: 'not found' });
    res.json(note);
  } catch (err) { console.error(err); res.status(500).json({ error: 'server error' }); }
});

module.exports = router;
