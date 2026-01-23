const { sequelize } = require('./models');

async function sync() {
  await sequelize.sync({ alter: true });
  console.log('Database synchronized.');
  process.exit(0);
}

sync().catch(err => { console.error(err); process.exit(1); });
