import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import postsRouter from './routes/posts.js';
import logger from './middleware/logger.js';
import errorHandler from './middleware/error.js';
import notFound from './middleware/notFound.js';

const port = process.env.PORT || 8000;

// --------------------
// Get the directory name
// --------------------
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
console.log({ __dirname });
console.log({ __filename });

// --------------------
// Initialize express into a variable
// --------------------
// appオブジェクトを使ってroute作成，ミドルウェア使用，サーバ開始，ポートでの待ち受け(外部からの接続要求(データ)を「待ち受け(リッスン))などを行う
const app = express();

// --------------------
// Body parser (middleware)
// --------------------
app.use(express.json()); // raw JSONデータ送信用
app.use(express.urlencoded({ extended: false })); // form-urlencodedデータ送信用

// --------------------
// Logger (middleware)
// --------------------
// どのリクエストでもログが表示される
app.use(logger);

// --------------------
// Setup static folder (middleware)
// --------------------
app.use(express.static(path.join(__dirname, 'public'))); // __dirnameはES moduleでは使用不可

// --------------------
// Routes (middleware)
// --------------------
app.use('/api/posts', postsRouter);

// --------------------
// Error handler (middleware): Routesの下
// --------------------
app.use(errorHandler);
app.use(notFound); // Catch All Error

// --------------------
// listen on a port
// --------------------
// app.listen(5000, () => console.log(`Server is running on port 5000`));
app.listen(port, () => console.log(`Server is running on port ${port}`));
