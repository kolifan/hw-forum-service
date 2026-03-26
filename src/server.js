import express from 'express';
import mongoose from 'mongoose';
import config from './configuration/config.js';
import postRoutes from './routes/post.routes.js';
import errorHandler from './middlewares/error.middleware.js';

const app = express();

app.use(express.json());
app.use('/forum', postRoutes);
app.use(errorHandler);

const connectDB = async () => {
    await mongoose.connect(config.mongodb.uri, config.mongodb.db);
    console.log('Connected to MongoDB');
};

async function startServer() {
    try {
        await connectDB();
        app.listen(config.port, () =>
            console.log(`Server running on port ${config.port}. Press Ctrl+C to quit.`)
        );
    } catch (e) {
        console.error('Failed connecting to MongoDB:', e);
        process.exit(1);
    }
}

startServer();