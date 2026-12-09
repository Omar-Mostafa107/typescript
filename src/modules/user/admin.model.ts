import type { Note } from "../note/note.model.js";
import type { NoteBook } from "../notebook/notebook.model.js";
import { User } from "./user.model.js";

export type AdminNoteAction = "list" | "remove" | "updateTitle";

/**
 * Admin Class (Requirement 2: Inheritance)

 */
export class Admin extends User {
  private readonly adminRole: string;

  constructor(
    id: number,
    name: string,
    email: string,
    password: string,
    phone: string,
    age: number,
    adminRole: string = "SuperAdmin"
  ) {
    super(id, name, email, password, phone, age);
    this.adminRole = adminRole;
  }

  /**
   * Allows the Admin to manage notes inside any NoteBook.
   */
  public manageNotes(
    notebook: NoteBook,
    action: AdminNoteAction,
    noteId?: number,
    newTitle?: string
  ): Note[] | boolean {
    switch (action) {
      case "list": {
        const notes = notebook.getNotes();
        console.log(
          `[Admin ${this.name}] Listing ${notes.length} note(s) in "${notebook.title}":`
        );
        notes.forEach((n) => {
          console.log(
            `  - Note #${n.id} ("${n.title}") by User #${n.userId}: "${n.preview(40)}"`
          );
        });
        return notes;
      }

      case "remove": {
        if (noteId === undefined) {
          throw new Error("noteId is required for the 'remove' action.");
        }
        const removed = notebook.removeNote(noteId);
        console.log(
          `[Admin ${this.name}] Remove Note #${noteId} from "${notebook.title}": ${
            removed ? "Success" : "Not Found"
          }`
        );
        return removed;
      }

      case "updateTitle": {
        if (noteId === undefined || !newTitle?.trim()) {
          throw new Error(
            "Both noteId and a non-empty newTitle are required for 'updateTitle'."
          );
        }
        const note = notebook.getNoteById(noteId);
        if (!note) return false;
        note.title = newTitle.trim();
        console.log(
          `[Admin ${this.name}] Updated Note #${noteId} title to "${note.title}".`
        );
        return true;
      }
    }
  }

  public override displayInfo(): void {
    console.log(
      `[Admin #${this._id} - ${this.adminRole}] Name: ${this.name} | Email: ${this.email} | Phone: ${this._phone} | Age: ${this.age} | Notebooks: ${this.getNotebooks().length}`
    );
  }
}
