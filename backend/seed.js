const bcrypt = require('bcryptjs');
const db = require('./database');
require('./models/User');
require('./models/SupplyItem');
require('./models/Routine');
require('./models/RoutineTask');
require('./models/VisitorRequest');
require('./models/Visit');
require('./models/Incident');
require('./models/EmergencyContact');
const User = require('./models/User');

(async () => {
  await db.sync({ force: true });
  const pass = await bcrypt.hash('123456', 10);
  await User.create({ name: 'Admin', email: 'admin@test.com', password: pass, role: 'admin' });
  await User.create({ name: 'Aya', email: 'aya@test.com', password: pass, role: 'student' });
  console.log('✅ Users created: admin@test.com / aya@test.com — password: 123456');
  process.exit(0);
})();