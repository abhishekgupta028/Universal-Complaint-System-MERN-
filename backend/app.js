const express = require('express');
const cors = require('cors');

const authRoutes = require('./routes/authRoutes');
const complaintRoutes = require('./routes/complaintRoutes');

const app = express();

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
  res.send('Universal Complaint System API running...');
});

app.use('/api/auth', authRoutes);
app.use('/api/complaints', complaintRoutes);

module.exports = app;
