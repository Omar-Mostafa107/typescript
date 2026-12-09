import type { User } from "../user/user.model.js";


export class Note {
  private readonly _id: number;
  public title: string;
  public content: string;
  private readonly _author: User;
  public readonly createdAt: Date;

  constructor(id: number, title: string, content: string, author: User) {
    if (!title.trim()) {
      throw new Error("Note title cannot be empty.");
    }
    this._id = id;
    this.title = title;
    this.content = content;
    this._author = author;
    this.createdAt = new Date();
  }

  public get id(): number {
    return this._id;
  }


  public get author(): User {
    return this._author;
  }

 
  public get userId(): number {
    return this._author.id;
  }

  
  public preview(maxLength: number = 50): string {
    const normalized = this.content.trim();
    if (normalized.length <= maxLength) {
      return normalized;
    }
    return `${normalized.slice(0, maxLength).trimEnd()}...`;
  }
}
