const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const connectDB = require('./config/database');

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

connectDB();

const authRoutes = require('./routes/auth.routes');
const dealsRoutes = require('./routes/deals.routes');
const adminRoutes = require('./routes/admin.routes');
const commentsRoutes = require('./routes/comments.routes');

app.use('/api/auth', authRoutes);
app.use('/api/deals', dealsRoutes);
app.use('/api', commentsRoutes);
app.use('/api/admin', adminRoutes); 


const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});



