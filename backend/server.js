require('dotenv').config();
const express = require('express');
const cors = require('cors');
const sequelize = require('./database');

// استدعاء الموديلات
require('./models/User');
require('./models/SupplyItem');
require('./models/Routine');
require('./models/RoutineTask');
require('./models/VisitorRequest');
require('./models/Visit');
require('./models/Incident');
require('./models/EmergencyContact');

const app = express();
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/auth', require('./routes/auth'));
app.use('/api/daily', require('./routes/daily'));
app.use('/api/visitor', require('./routes/visitor'));
app.use('/api/safety', require('./routes/safety'));

// الصفحة الرئيسية
app.get('/', (req, res) => res.json({ msg: 'Roommate Manager API ✅' }));

// تشغيل السيرفر والداتابيز
sequelize.sync({ alter: true }).then(() => {
  console.log('✅ Database Ready (SQLite)');
  app.listen(process.env.PORT || 5000, () => {
    console.log(`🚀 Server running on http://localhost:${process.env.PORT || 5000}`);
  });
}).catch(err => {
  console.error('❌ DB Error:', err);
});