import express from 'express';
import { createNote, deleteNote, getAllNotes, getNoteById, updateNote } from '../controllers/note.controller.js';

const noteRouter = express.Router();

noteRouter.post('/', createNote);
noteRouter.get('/', getAllNotes);
noteRouter.get('/:id', getNoteById);
noteRouter.put('/:id', updateNote);
noteRouter.delete('/:id', deleteNote);

export default noteRouter;