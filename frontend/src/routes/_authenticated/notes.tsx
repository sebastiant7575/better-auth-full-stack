import { createFileRoute } from "@tanstack/react-router";
import { useState, useEffect } from "react";
import { fetchNotes, createNote, deleteNote, type Note } from "~/lib/api";

export const Route = createFileRoute("/_authenticated/notes")({
  component: NotesPage,
});

function NotesPage() {
  const [notes, setNotes] = useState<Note[]>([]);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [loading, setLoading] = useState(true);

  const loadNotes = async () => {
    setLoading(true);
    const data = await fetchNotes();
    setNotes(data);
    setLoading(false);
  };

  useEffect(() => {
    loadNotes();
  }, []);

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    await createNote(title, content);
    setTitle("");
    setContent("");
    loadNotes();
  };

  const handleDelete = async (id: string) => {
    await deleteNote(id);
    loadNotes();
  };

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Notes</h1>

      <form
        onSubmit={handleCreate}
        className="rounded border border-gray-200 bg-white p-6 mb-6 space-y-3"
      >
        <input
          type="text"
          placeholder="Title"
          required
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="w-full rounded border border-gray-300 px-3 py-2"
        />
        <textarea
          placeholder="Content (optional)"
          value={content}
          onChange={(e) => setContent(e.target.value)}
          rows={3}
          className="w-full rounded border border-gray-300 px-3 py-2"
        />
        <button
          type="submit"
          className="rounded bg-blue-600 px-4 py-2 text-sm text-white hover:bg-blue-700"
        >
          Add note
        </button>
      </form>

      {loading ? (
        <p className="text-gray-500">Loading...</p>
      ) : notes.length === 0 ? (
        <p className="text-gray-500">No notes yet. Create your first one above.</p>
      ) : (
        <div className="space-y-3">
          {notes.map((note) => (
            <div
              key={note.id}
              className="rounded border border-gray-200 bg-white p-4 flex items-start justify-between gap-4"
            >
              <div>
                <h3 className="font-semibold text-gray-900">{note.title}</h3>
                {note.content && (
                  <p className="text-sm text-gray-600 mt-1">{note.content}</p>
                )}
                <p className="text-xs text-gray-400 mt-2">
                  {new Date(note.createdAt).toLocaleString()}
                </p>
              </div>
              <button
                onClick={() => handleDelete(note.id)}
                className="text-sm text-red-600 hover:text-red-800 cursor-pointer shrink-0"
              >
                Delete
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
