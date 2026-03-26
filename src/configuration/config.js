import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const envPath = path.resolve(__dirname, '../../.env');

const result = dotenv.config({ path: envPath });

console.log('envPath =', envPath);
console.log('dotenv result =', result);
console.log('PORT =', process.env.PORT);
console.log('MONGO_URI =', process.env.MONGO_URI);

const config = {
    port: process.env.PORT || 3000,
    mongodb: {
        uri: process.env.MONGO_URI || 'mongodb://edd:1234/localhost:27017/java62?authSource=admin',
        db: {
            dbName: process.env.DB_NAME || 'java62'
        }
    }
}

export default config;