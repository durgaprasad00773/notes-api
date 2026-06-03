import express from 'express';
import { createNote, deleteNote, getAllNotes, getNoteById, updateNote } from '../controllers/note.controller.js';
import { createNoteValidator } from '../validators/note.validator.js';
import { validateRequest } from '../middleware/validationResult.middleware.js';
import auth from '../middleware/auth.middleware.js';

const noteRouter = express.Router();

noteRouter.post('/', auth, createNoteValidator, validateRequest, createNote);
noteRouter.get('/', auth, getAllNotes);
noteRouter.get('/:id', auth, getNoteById);
noteRouter.put('/:id', auth, updateNote);
noteRouter.delete('/:id', auth, deleteNote);

export default noteRouter;