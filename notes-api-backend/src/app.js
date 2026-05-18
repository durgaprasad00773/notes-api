import express from 'express';
import cors from 'cors';
import router from './routes/note.routes.js';

const app = express();

app.use(cors());
app.use(express.json());
app.use('/api/notes', router);

export default app;