import { test, expect } from "@playwright/test";
//Assigning Types to Variables
interface User {
  id: number;
  firstName: string;
  lastName: string;
  isAdmin: boolean;
}

const defaultUser: User = {
  id: 1,
  firstName: "John",
  lastName: "Doe",
  isAdmin: false
}; //we ensure that defaultUser is of type User

const getUserId = (user: User) => {
  return user.id;
};
test("Default user should have all properties", () => {
  expect(getUserId(defaultUser)).toEqual(1);
});

//--------------------------------------------
//Constraining value types
//type userRole = "admin" | "user" | "super-admin"; //userRole can only be one of these three values
interface User2 {
  idUser: number;
  firstN: string;
  lastN: string;
  //role: userRole;
  role: "admin" | "user" | "super-admin"; //directly using union type for role
}
export const defaultUser2: User2 = {
  idUser: 1,
  firstN: "John",
  lastN: "Doe",
  role: "admin"
};

test("User Role - union solution", () => {
  console.log(defaultUser2.role);
});
