require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const app = express();

app.use(express.json());
app.use(require('cors')());

// חיבור ל־MongoDB
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB connected"))
  .catch(err => console.error("MongoDB error: ", err));

// חיבור הנתיבים
const orderRoutes = require('./routes/orders');
app.use('/api/orders', orderRoutes);

// בדיקת API בסיסית
app.get('/', (req, res) => {
  res.send('API is running');
});

// הרמת שרת
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
