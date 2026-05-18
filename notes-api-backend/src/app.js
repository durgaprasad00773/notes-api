import express from 'express';
import cors from 'cors';
import noteRouter from './routes/note.routes.js';
import userRouter from './routes/user.routes.js';
import auth from './middleware/auth.middleware.js';

const app = express();

app.use(cors());
app.use(express.json());
app.use('/api/notes', noteRouter);
app.use('/api/user', userRouter);

export default app;