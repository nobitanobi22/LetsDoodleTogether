require('dotenv').config();
const mongoose = require('mongoose');

// Initialize database connection
const initializeDatabase = async () => {
    const mongoUri = process.env.MONGO_URI;
    
    if (!mongoUri) {
        console.error('❌ Error: MONGO_URI environment variable is not defined');
        process.exit(1);
    }
    
    try {
        const options = {
            useNewUrlParser: true,
            useUnifiedTopology: true,
        };
        
        await mongoose.connect(mongoUri, options);
        console.log('✅ Database connection established successfully');
    } catch (err) {
        console.error('❌ Database connection failed:', err.message);
        process.exit(1);
    }
};

module.exports = initializeDatabase;
