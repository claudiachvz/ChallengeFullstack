const app = require('./app');
const port = process.env.PORT || 3000;

app.listen(port, () => {
  console.log(`Challenger backend listening on http://localhost:${port}`);
});
