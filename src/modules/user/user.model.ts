import type { NoteBook } from "../notebook/notebook.model.js";

/**
 * Base Class: User (Requirement 1 & Requirement 5: Aggregation with NoteBook)
 
 */
export class User {
  protected readonly _id: number;
  public name: string;
  public email: string;
  private _password: string;
  protected _phone: string;
  private _age!: number;

  
  private notebooks: NoteBook[] = [];

  constructor(
    id: number,
    name: string,
    email: string,
    password: string,
    phone: string,
    age: number
  ) {
    this._id = id;
    this.name = name;
    this.email = email;
    this._password = password;
    this._phone = phone;
    this.age = age; // Triggers age validation (18 - 60)
  }

  public get id(): number {
    return this._id;
  }

  public get phone(): string {
    return this._phone;
  }

  public set phone(newPhone: string) {
    if (!newPhone.trim()) {
      throw new Error("Phone number cannot be empty.");
    }
    this._phone = newPhone;
  }

  public get age(): number {
    return this._age;
  }

  public set age(value: number) {
    if (value < 18 || value > 60) {
      throw new Error(`Invalid age (${value}): age must be between 18 and 60.`);
    }
    this._age = value;
  }

  public verifyPassword(input: string): boolean {
    return this._password === input;
  }

  public changePassword(currentPassword: string, newPassword: string): void {
    if (!this.verifyPassword(currentPassword)) {
      throw new Error("Current password is incorrect.");
    }
    if (newPassword.length < 6) {
      throw new Error("New password must be at least 6 characters long.");
    }
    this._password = newPassword;
  }

  public addNotebook(notebook: NoteBook): void {
    const alreadyOwned = this.notebooks.some((nb) => nb.id === notebook.id);
    if (!alreadyOwned) {
      this.notebooks.push(notebook);
    }
  }

  public removeNotebook(notebookId: number): boolean {
    const index = this.notebooks.findIndex((nb) => nb.id === notebookId);
    if (index === -1) return false;
    this.notebooks.splice(index, 1);
    return true;
  }

  public getNotebooks(): NoteBook[] {
    return [...this.notebooks];
  }

  
  public displayInfo(): void {
    console.log(
      `[User #${this._id}] Name: ${this.name} | Email: ${this.email} | Phone: ${this._phone} | Age: ${this._age} | Notebooks: ${this.notebooks.length}`
    );
  }
}
