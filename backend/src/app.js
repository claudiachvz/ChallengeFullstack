const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const { sequelize } = require('./models');
const noteRouter = require('./controllers/noteController');

const app = express();
app.use(cors());
app.use(bodyParser.json());

app.use('/api/notes', noteRouter);
app.get('/', (req, res) => res.json({ ok: true }));

sequelize.authenticate()
  .then(() => console.log('Database connected'))
  .catch(err => console.error('DB connection error', err));

module.exports = app;
