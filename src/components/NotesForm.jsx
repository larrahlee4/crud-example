import React from "react";

function NotesForm({
  currentNote,
  setCurrentNote,
  addNote,
  updateNote,
  editId,
}) {
  return (
    <div className="border-2 border-gray-700 rounded-2xl p-6 mb-6 bg-gray-100">
      <h2 className="text-xl font-semibold text-black mb-4">Create Note</h2>

      <div className="flex gap-4 items-center">
        <input
          type="text"
          value={currentNote}
          onChange={(e) => setCurrentNote(e.target.value)}
          placeholder="Enter your note..."
          className="flex-1 border-2 border-black rounded-2xl px-3 py-2 bg-white text-black"
        />

        {editId ? (
          <button
            onClick={updateNote}
            className="px-4 py-2 bg-black text-white rounded-2xl border-2 border-black"
          >
            Update
          </button>
        ) : (
          <button
            onClick={addNote}
            className="px-4 py-2 bg-black text-white rounded-2xl border-2 border-black"
          >
            Add Note
          </button>
        )}
      </div>
    </div>
  );
}

export default NotesForm;
