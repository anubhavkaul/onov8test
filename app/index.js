const express = require('express');
const mongoose = require('mongoose');
const app = express();
const PORT = process.env.PORT || 80;
const DB_URI = process.env.MONGO_URI || "mongodb+srv://anubhavkaulaws_db_user:PkPm3sinic9kUUjR@cluster0.ogq5go4.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0";

mongoose.connect(DB_URI, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => console.log('Connected to MongoDB'))
  .catch(err => console.error('MongoDB connection failed:', err.message));

app.get('/', (req, res) => res.send('Hello from Node.js + MongoDB on ECS!'));
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
