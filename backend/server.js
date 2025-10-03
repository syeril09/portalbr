const express = require('express');
const cors = require('cors');
const sequelize = require('./db');
const Article = require('./models/Article');
const articleRoutes = require('./routes/articleRoutes');

const app = express();
app.use(cors());
app.use(express.json());

// API berita
app.use('/api/berita', articleRoutes);

sequelize.sync({ alter: true }).then(() => {
  console.log('✅ Database connected');
  app.listen(5000, () => console.log('🚀 Server running on http://localhost:5000'));
});
