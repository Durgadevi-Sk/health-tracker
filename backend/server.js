const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();


const app = express();
app.use(express.json());
app.use(cors());


const authRoutes = require('./routes/auth');
const entryRoutes = require('./routes/entries');


app.use('/api/auth', authRoutes);
app.use('/api/entries', entryRoutes);


const PORT = process.env.PORT || 5000;


mongoose
.connect(process.env.MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true })
.then(() => {
console.log('MongoDB connected');
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
})
.catch((err) => console.error('Mongo connect error', err));