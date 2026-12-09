import { Storage } from "../../common/index.js";
import { Note } from "../note/note.model.js";
import type { User } from "../user/user.model.js";


export class NoteBook {
  private readonly _id: number;
  public title: string;
  private readonly notes: Storage<Note>;

  constructor(id: number, title: string) {
    if (!title.trim()) {
      throw new Error("NoteBook title cannot be empty.");
    }
    this._id = id;
    this.title = title;
    this.notes = new Storage<Note>();
  }

  public get id(): number {
    return this._id;
  }

 
  public addNote(
    noteId: number,
    title: string,
    content: string,
    author: User
  ): Note {
    const existing = this.getNoteById(noteId);
    if (existing) {
      throw new Error(`Note with ID ${noteId} already exists in "${this.title}".`);
    }

    const note = new Note(noteId, title, content, author);
    this.notes.addItem(note);
    return note;
  }

  /
  public removeNote(noteId: number): boolean {
    return this.notes.removeItem((note) => note.id === noteId);
  }

 
  public getNoteById(noteId: number): Note | undefined {
    return this.notes.findItem((note) => note.id === noteId);
  }

  public getNotes(): Note[] {
    return this.notes.getAllItems();
  }

  
  public clearNotes(): void {
    this.notes.clear();
  }
}
