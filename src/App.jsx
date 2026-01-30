import React, { useState, useEffect } from "react";
import NotesForm from "./components/NotesForm";
import NotesList from "./components/NoteList";
import "./App.css";

function App() {
  const [notes, setNotes] = useState([]);
  const [currentNote, setCurrentNote] = useState("");
  const [editId, setEditId] = useState(null);

  // Load notes from localStorage on mount
  useEffect(() => {
    const savedNotes = JSON.parse(localStorage.getItem("notes")) || [];
    setNotes(savedNotes);
  }, []);

  // Save notes to localStorage
  const saveNotes = (updatedNotes) => {
    setNotes(updatedNotes);
    localStorage.setItem("notes", JSON.stringify(updatedNotes));
  };

  // Add a new note
  const addNote = () => {
    if (!currentNote.trim()) return;

    const newNote = { id: Date.now(), text: currentNote };
    saveNotes([...notes, newNote]);
    setCurrentNote("");
  };

  // Update an existing note
  const updateNote = () => {
    const updatedNotes = notes.map((note) =>
      note.id === editId ? { ...note, text: currentNote } : note,
    );
    saveNotes(updatedNotes);
    setCurrentNote("");
    setEditId(null);
  };

  // Delete a note
  const deleteNote = (id) => {
    const updatedNotes = notes.filter((note) => note.id !== id);
    saveNotes(updatedNotes);
  };

  // Start editing a note
  const startEdit = (note) => {
    setEditId(note.id);
    setCurrentNote(note.text);
  };

  return (
    <div className="min-h-screen bg-white flex justify-center items-start p-10">
      <div className="border-4 border-black rounded-3xl p-6 w-full max-w-4xl">
        <h1 className="text-3xl font-bold mb-4 text-black">Notes CRUD App</h1>

        <NotesForm
          currentNote={currentNote}
          setCurrentNote={setCurrentNote}
          addNote={addNote}
          updateNote={updateNote}
          editId={editId}
        />

        <NotesList
          notes={notes}
          startEdit={startEdit}
          deleteNote={deleteNote}
        />
      </div>
    </div>
  );
}

export default App;
