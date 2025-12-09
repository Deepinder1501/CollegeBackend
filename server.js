const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const dotenv = require('dotenv');
const eventroutes = require('./routes/eventroutes');
const registrationRoutes = require('./routes/registrationRoutes');
const authRoutes = require('./routes/auth'); 

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

mongoose.connect(process.env.MONGO_URI || 'mongodb+srv://deepinder1501:Deep%4015012005@cluster0.fi21sgd.mongodb.net/events?appName=Cluster0')
  .then(() => console.log( 'MongoDB Atlas connected!'))
  .catch(err => console.error('MongoDB connection error:', err));

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
  res.send("College Event Management System backend running ");
});

app.use('/api/auth', authRoutes);       
app.use('/registrations', registrationRoutes);
app.use('/events', eventroutes);

app.listen(PORT, () => {
  console.log(` Server running at http://localhost:${PORT}`);
});
