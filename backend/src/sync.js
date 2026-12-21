const { sequelize } = require('./models');

async function sync() {
  // Sin alter: en SQLite, alter recrea las tablas intermedias y las rompe en cada arranque
  await sequelize.sync();
  console.log('Database synchronized.');
  process.exit(0);
}

sync().catch(err => { console.error(err); process.exit(1); });
