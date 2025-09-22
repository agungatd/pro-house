const asyncErrorHandler = require('../middlewares/helpers/asyncErrorHandler');
const SearchFeatures = require('../utils/searchFeatures');
const ErrorHandler = require('../utils/errorHandler');
const { v4: uuidv4 } = require('uuid');

// In-memory 'database'
let notes = [
    { id: uuidv4(), title: 'First Note', content: 'This is the first note.' },
    { id: uuidv4(), title: 'Second Note', content: 'This is the second note.' }
];

// Get All Notes
exports.getAllNotes = asyncErrorHandler(async (req, res, next) => {
    console.log('Fetching all notes...');
    res.status(200).json({
        success: true,
        count: notes.length,
        data: notes
    });
});

exports.createNote = asyncErrorHandler(async (req, res, next) => {
    const { title, content } = req.body;

    if (!title || !content) {
        return res.status(400).json({ success: false, message: 'Please provide title and content' });
    }

    const newNote = {
        id: uuidv4(),
        title,
        content
    };

    notes.push(newNote);
    console.log('New note created:', newNote);
    res.status(201).json({
        success: true,
        data: newNote
    });
});

exports.getNoteById = asyncErrorHandler(async (req, res, next) => {
    const note = notes.find(n => n.id === req.params.id);

    if (!note) {
        return res.status(404).json({ success: false, message: 'Note not found' });
    }

    console.log('Fetching note by ID:', req.params.id);
    res.status(200).json({
        success: true,
        data: note
    });
});

exports.updateNote = asyncErrorHandler(async (req, res, next) => {
    const { title, content } = req.body;
    const noteIndex = notes.findIndex(n => n.id === req.params.id);

    if (noteIndex === -1) {
        return res.status(404).json({ success: false, message: 'Note not found' });
    }

    // Update note with new data
    notes[noteIndex] = { ...notes[noteIndex], title, content };
    
    console.log('Note updated:', notes[noteIndex]);
    res.status(200).json({
        success: true,
        data: notes[noteIndex]
    });
});

exports.deleteNote = asyncErrorHandler(async (req, res, next) => {
    const noteIndex = notes.findIndex(n => n.id === req.params.id);

    if (noteIndex === -1) {
        return res.status(404).json({ success: false, message: 'Note not found' });
    }

    notes.splice(noteIndex, 1); // Remove the note from the array

    console.log('Note deleted with ID:', req.params.id);
    res.status(200).json({
        success: true,
        message: 'Note deleted successfully'
    });
});