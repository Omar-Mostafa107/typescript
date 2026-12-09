import { Storage } from "./common/index.js";
import { Admin, NoteBook, User } from "./modules/index.js";

console.log("=== Simple Notes Management System (TypeScript OOP) ===\n");

// 1. Base Class - User (with access modifiers & age validation 18..60)
const user1 = new User(
  1,
  "Omar Mostafa",
  "omar@example.com",
  "secret123",
  "+201001234567",
  22
);
user1.displayInfo();

// Demonstrate age constraint validation
try {
  new User(99, "Too Young", "young@example.com", "pass123", "01000000000", 16);
} catch (err) {
  console.log("Validation check:", (err as Error).message);
}

// 2. Inheritance - Admin extends User
const admin = new Admin(
  2,
  "Sara Ahmed",
  "sara.admin@example.com",
  "adminPass99",
  "+201119876543",
  29,
  "SystemAdmin"
);
admin.displayInfo();

// 3 & 5. Aggregation - User owns independent NoteBook instances
const workNotebook = new NoteBook(101, "Backend Architecture");
const studyNotebook = new NoteBook(102, "TypeScript OOP Notes");

user1.addNotebook(workNotebook);
user1.addNotebook(studyNotebook);
console.log(`\n${user1.name} owns ${user1.getNotebooks().length} notebooks.`);

// 4 & 6. Composition (NoteBook owns Notes) & Association (Note references author User)
const note1 = workNotebook.addNote(
  1001,
  "SOLID Principles",
  "Single Responsibility, Open-Closed, Liskov Substitution, Interface Segregation, and Dependency Inversion.",
  user1
);
const note2 = workNotebook.addNote(
  1002,
  "UML Relationships",
  "Inheritance, Composition, Aggregation, and Association define how classes interact.",
  user1
);

console.log(`\nNote #${note1.id} author ID (Association): ${note1.userId}`);
console.log(`Note #${note1.id} preview: "${note1.preview(45)}"`);

// Admin manages notes in user's notebook
console.log("");
admin.manageNotes(workNotebook, "list");
admin.manageNotes(workNotebook, "updateTitle", 1002, "UML Class Relationships");
admin.manageNotes(workNotebook, "remove", 1001);
admin.manageNotes(workNotebook, "list");

// 7. Generics - Storage<T> working with any data type
console.log("\n=== Generic Storage<T> Demo ===");
const tagStorage = new Storage<string>();
tagStorage.addItem("typescript");
tagStorage.addItem("oop");
tagStorage.addItem("uml");
tagStorage.removeItem("oop");
console.log("Stored tags:", tagStorage.getAllItems());

const userStorage = new Storage<User>();
userStorage.addItem(user1);
userStorage.addItem(admin);
console.log(
  "Stored users:",
  userStorage.getAllItems().map((u) => u.name)
);
