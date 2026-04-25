const express = require('express');

const sequelize = require('./src/config/db');
require('./src/models/user.model');
require('dotenv').config();

(async () => {
    await sequelize.sync({ alter: true });
})();

const app = express();

app.use(express.json());

app.get('/', (req, res) => {
    console.log("Root API hit");
    res.send("API working");
});

(async () => {
    try {
        await sequelize.authenticate();
        console.log('✅ MySQL Connected Successfully');
    } catch (error) {
        console.error('❌ DB Connection Failed:', error.message);
    }
})();

const authRoutes = require('./src/routes/auth.routes');
app.use('/auth', authRoutes);

const contentRoutes = require('./src/routes/content.routes');
app.use('/content', contentRoutes);
app.listen(3000,
    () => console.log('🚀 Server running on http://localhost:3000')
);
