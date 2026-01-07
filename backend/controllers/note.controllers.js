import mongoose from "mongoose";
import Note from "../models/note.model.js";

/**
 * CREATE NOTE
 */
export const createNote = async (req, res) => {
  try {
    const { title, content } = req.body;

    if (!title || !content) {
      return res.status(400).json({
        message: "Title and content are required",
      });
    }

    const newNote = new Note({ title, content });
    await newNote.save();

    return res.status(201).json(newNote);

  } catch (error) {
    return res.status(500).json({
      message: error.message,
    });
  }
};

/**
 * GET ALL NOTES
 */
export const getNotes = async (req, res) => {
  try {
    const notes = await Note.find().sort({ createdAt: -1 });
    return res.status(200).json(notes);

  } catch (error) {
    return res.status(500).json({
      message: error.message,
    });
  }
};

/**
 * UPDATE NOTE
 */
export const updateNotes = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, content } = req.body;

    // validate MongoDB ObjectId
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        message: "Invalid note ID",
      });
    }

    const updatedNote = await Note.findByIdAndUpdate(
      id,
      { title, content },
      { new: true, runValidators: true }
    );

    if (!updatedNote) {
      return res.status(404).json({
        message: "Note not found",
      });
    }

    return res.status(200).json(updatedNote);

  } catch (error) {
    return res.status(500).json({
      message: error.message,
    });
  }
};



export const deleteNote = async (req, res) => {
  try {
    const deleteNote = await Note.findByIdAndDelete(req.params.id)
    if (!deleteNote) {
      return res.status(404).json({
        message: "Note not found",
      });
    }
    return res.status(200).json(deleteNote);

  } catch (error) {
    return res.status(500).json({
      message: error.message,
    });
  }
};
