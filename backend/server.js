const path = require('path');
const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
const dotenv = require('dotenv');
const connectDB = require('./config/db');
const User = require('./models/User');
const authRoutes = require('./routes/authRoutes');
const projectRoutes = require('./routes/projectRoutes');
const taskRoutes = require('./routes/taskRoutes');
const dashboardRoutes = require('./routes/dashboardRoutes');
const userRoutes = require('./routes/userRoutes');
const { notFound, errorHandler } = require('./middleware/errorMiddleware');

dotenv.config();
connectDB();

const seedDemoUsers = async () => {
  try {
    const adminEmail = 'admin@teammanager.com';
    const memberEmail = 'member@teammanager.com';

    const adminExists = await User.findOne({ email: adminEmail });
    if (!adminExists) {
      await User.create({
        name: 'Admin User',
        email: adminEmail,
        password: 'Admin123',
        role: 'admin',
      });
      console.log('Demo admin user created:', adminEmail);
    }

    const memberExists = await User.findOne({ email: memberEmail });
    if (!memberExists) {
      await User.create({
        name: 'Team Member',
        email: memberEmail,
        password: 'Member123',
        role: 'member',
      });
      console.log('Demo member user created:', memberEmail);
    }
  } catch (err) {
    console.error('Failed to seed demo users:', err.message);
  }
};

seedDemoUsers();

const app = express();
app.use(express.json());
app.use(cors());
app.use(morgan('dev'));

app.get('/', (req, res) => {
  res.json({ message: 'Team Task Manager backend is running' });
});

app.use('/api/auth', authRoutes);
app.use('/api/projects', projectRoutes);
app.use('/api/tasks', taskRoutes);
app.use('/api/dashboard', dashboardRoutes);
app.use('/api/users', userRoutes);

app.use(notFound);
app.use(errorHandler);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`);
});
