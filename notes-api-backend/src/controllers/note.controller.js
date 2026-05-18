import Note from '../models/note.model.js';

const createNote = async (req, res) => {
    const {title, content} = req.body;
    if(!title || !content) {
        return res.status(400).json({
            message : "Title and content are required"
        });
    }

    try{
        const savedNote = await Note.create({title, content, user : req.user.id});
        res.status(201).json({
            success: true,
            message : "Note created successfully",
            data: savedNote
        });
    }
    catch(error)
    {
        res.status(500).json({
            success: false,
            message : "Error creating note",
            error: error.message
        });
    }
}

const getAllNotes = async(req, res) => {
    try{
        const notes = await Note.find({user : req.user.id}).sort({createdAt : -1});
        res.status(200).json({
            success: true,
            message : "Notes retrieved successfully",
            data: notes
        })
    }
    catch(error)
    {
        res.status(500).json({
            success: false,
            message : "Error retrieving notes",
            error: error.message
        })
    }

}

const getNoteById = async(req, res) => {
    const {id} = req.params;
    try{
        const note = await Note.findOne({
            _id: id,
            user: req.user.id
        });
        if(!note) {
            return res.status(404).json({
                success: false,
                message : "Note not found"
            });
        }
        res.status(200).json({
            success: true,
            message : "Note retrieved successfully",
            data: note
        });
    }
    catch(error) {
        res.status(500).json({
            success: false,
            message : "Error retrieving note",
            error: error.message
        });
    }
}

const updateNote = async(req, res) => {
    const {id} = req.params;
    const {title, content} = req.body;
    try{
        const updatedNote = await Note.findOneAndUpdate({
            _id: id,
            user: req.user.id
        }, {title, content}, {new : true});
        if(!updatedNote)
        {
            return res.status(404).json({
                success: false,
                message : "Note not found"
            });
        }
        res.status(200).json({
            success: true,
            message : "Note updated successfully",
            data: updatedNote
        });
    }
    catch(error) {
        res.status(500).json({
            success: false,
            message : "Error updating note",
            error: error.message
        });
    }
}

const deleteNote = async(req, res) => {
    const {id} = req.params;
    const deletedNote = await Note.findOneAndDelete({
        _id: id,
        user: req.user.id
    });
    if(!deletedNote)
    {
        return res.status(404).json({
            success : false,
            message : "Note not found"
        })
    }
    res.status(200).json({
        success : true,
        message : "Note deleted successfully"
    })
}

export {createNote, getAllNotes, getNoteById, updateNote, deleteNote};