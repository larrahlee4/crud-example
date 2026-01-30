import React from "react";

function NotesList({ notes, startEdit, deleteNote }) {
  return (
    <div className="border-2 border-black rounded-2xl p-4 bg-gray-100">
      <h2 className="text-xl font-semibold text-black mb-4">Notes</h2>
      <ul className="space-y-4">
        {notes.length === 0 ? (
          <li className="p-3 bg-white rounded border border-gray-700 text-gray-700 italic">
            No notes yet.
          </li>
        ) : (
          notes.map((note) => (
            <li
              key={note.id}
              className="flex justify-between items-center p-3 bg-white rounded"
            >
              <span className="flex-1 text-black">{note.text}</span>

              <div className="flex gap-2">
                <button
                  onClick={() => startEdit(note)}
                  className="border-2 border-black px-3 py-1 rounded-2xl bg-gray-200 text-black"
                >
                  Edit
                </button>
                <button
                  onClick={() => deleteNote(note.id)}
                  className="border-2 border-black px-3 py-1 rounded-2xl bg-gray-200 text-black"
                >
                  Delete
                </button>
              </div>
            </li>
          ))
        )}
      </ul>
    </div>
  );
}

export default NotesList;
