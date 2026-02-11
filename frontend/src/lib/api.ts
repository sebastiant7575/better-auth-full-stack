const API_URL = import.meta.env.VITE_AUTH_URL || "http://localhost:3002";

export interface Note {
  id: string;
  title: string;
  content: string;
  userId: string;
  createdAt: string;
  updatedAt: string;
}

export async function fetchNotes(): Promise<Note[]> {
  const res = await fetch(`${API_URL}/api/notes`, { credentials: "include" });
  if (!res.ok) throw new Error("Failed to fetch notes");
  return res.json();
}

export async function createNote(
  title: string,
  content: string
): Promise<Note> {
  const res = await fetch(`${API_URL}/api/notes`, {
    method: "POST",
    credentials: "include",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ title, content }),
  });
  if (!res.ok) throw new Error("Failed to create note");
  return res.json();
}

export async function deleteNote(id: string): Promise<void> {
  const res = await fetch(`${API_URL}/api/notes/${id}`, {
    method: "DELETE",
    credentials: "include",
  });
  if (!res.ok) throw new Error("Failed to delete note");
}
