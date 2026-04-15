import { expect, test } from "@playwright/test";

let myName: string = "Bob";
const myAge = 35;
// *Primitive Data Types: string, number, boolean
let numberOfWheels: number = 4;
let isStudent: boolean = false;

type Address = {
  street: string;
  city: string;
  country: string;
};
type Person = {
  name: string;
  age: number;
  isEmployed: boolean;
  address?: Address;
};

let person1: Person = {
  name: "Alice",
  age: 30,
  isEmployed: true,
  address: {
    street: "123 Main St",
    city: "New York",
    country: "USA"
  }
};

let person2: Person = {
  name: "Bob",
  age: 35,
  isEmployed: false
};

function displayPersonInfo(person: Person) {
  console.log(`Name: ${person.name}`);
  console.log(`Age: ${person.age}`);
  console.log(`Employed: ${person.isEmployed ? "Yes" : "No"}`);
  console.log(
    `${person.name} lives in ${person.address?.city || "an unknown city"}`
  );
}

// displayPersonInfo(person1);
// displayPersonInfo(person2);
//--------------------------------------------------------------
type User = {
  id: number;
  username: string;
  role: "member" | "contributor" | "admin";
};

// type UserUpdate = {
//   username?: string;
//   role?: "member" | "contributor" | "admin";
// };
let nextId: number = 1;

const users: User[] = [
  { id: nextId++, username: "john_doe", role: "member" },
  { id: nextId++, username: "jane_smith", role: "contributor" },
  { id: nextId++, username: "alice_jones", role: "admin" },
  { id: nextId++, username: "charlie_brown", role: "member" }
];
type UserUpdate = Partial<User>;
//Partial este un tip generic care face toate proprietățile unui tip opționale. În acest caz, UserUpdate va avea aceleași proprietăți ca User, dar toate vor fi opționale.

// Find the user in the array by the id
// Use Object.assign to update the found user in place.
// Check MDN if you need help with using Object.assign

// function updateUser(id: number, updates: any): User | void {
//   const findUser = users.find((user) => user.id === id);
//   if (!findUser) {
//     console.error(`User with id ${id} not found.`);
//     return;
//   }
//   const updatedUser = Object.assign(findUser, updates);

//   return updatedUser;

//};

function addNewUser(newUser: Omit<User, "id">): User {
  const user: User = {
    id: nextId++,
    ...newUser
  };
  users.push(user);
  return user;
}
// Example updates:
test("Update user information", () => {
  // updateUser(1, { username: "new_john_doe" });
  // updateUser(4, { role: "contributor" });
  addNewUser({ username: "joe_schmoe", role: "member" });

  console.log(users);
});
