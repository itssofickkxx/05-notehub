import axios from "axios";
import type { NewNote, Note } from "../types/note";

export interface FetchNotesParams {
  page?: number;
  perPage?: number;
  search?: string;
}

export interface FetchNotesResponse {
  notes: Note[];
  totalPages: number;
}

const noteApi = axios.create({
  baseURL: "https://notehub-public.goit.study/api",
  headers: {
    Authorization: `Bearer ${import.meta.env.VITE_NOTEHUB_TOKEN ?? ""}`,
  },
});

/** Fetch a paginated list of notes with optional search query. */
export async function fetchNotes({
  page = 1,
  perPage = 12,
  search = "",
}: FetchNotesParams = {}): Promise<FetchNotesResponse> {
  const params: Record<string, string | number> = {
    page,
    perPage,
  };

  const trimmedSearch = search.trim();
  if (trimmedSearch) {
    params.search = trimmedSearch;
  }

  const response = await noteApi.get<FetchNotesResponse>("/notes", {
    params,
  });

  return response.data;
}

/** Create a new note and return the created record. */
export async function createNote(newNote: NewNote): Promise<Note> {
  const response = await noteApi.post<Note>("/notes", newNote);
  return response.data;
}

/** Delete a note by ID and return the deleted record. */
export async function deleteNote(noteId: string): Promise<Note> {
  const response = await noteApi.delete<Note>(`/notes/${noteId}`);
  return response.data;
}
